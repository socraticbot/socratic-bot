import { after } from 'next/server';
import { json } from '@/lib/server/http';
import { grokModelId } from '@/lib/server/grok';
import { hostedSlackConfigured } from '@/lib/server/slack-install';
import {
  channelAllowed,
  slackConfig,
  slackSigningSecret,
  userAllowed,
  verifySlackSignature,
  type SlackConfig,
} from '@/lib/server/slack';
import { handleSlackEvent, type SlackEventEnvelope, type SlackIncomingEvent } from '@/lib/server/slack-tutor';

export const runtime = 'nodejs';
export const maxDuration = 60;

/** Matches lib/server/slack.ts MAX_SKEW_SECONDS (not exported). */
const MAX_SKEW_SECONDS = 60 * 5;

/** Setup check. Reports whether the bot can run, never a secret. */
export async function GET() {
  return json({
    slack: Boolean(slackConfig() || hostedSlackConfigured()),
    hosted: hostedSlackConfigured(),
    model: grokModelId(),
  });
}

/**
 * Slack Events API. Acknowledge within three seconds, then answer in the thread.
 * Conversation text is not logged or stored by this app.
 */
export async function POST(request: Request) {
  const userAgent = (request.headers.get('user-agent') ?? '').slice(0, 80);
  const timestampHeader = request.headers.get('x-slack-request-timestamp');
  const signatureHeader = request.headers.get('x-slack-signature');
  const retryNum = request.headers.get('x-slack-retry-num');
  const retryReason = request.headers.get('x-slack-retry-reason');
  console.info('[slack-debug]', 'post_received', {
    userAgent,
    hasSignature: Boolean(signatureHeader),
    hasTimestamp: Boolean(timestampHeader),
    ...(retryNum !== null ? { retryNum } : {}),
    ...(retryReason !== null ? { retryReason } : {}),
  });

  const signingSecret = slackSigningSecret();
  if (!signingSecret) {
    console.info('[slack-debug]', 'rejected_503', { reason: 'missing_signing_secret' });
    return json({ error: 'Slack is not configured' }, 503);
  }

  const rawBody = await request.text();
  const bodyBytes = new TextEncoder().encode(rawBody).byteLength;
  const signed = verifySlackSignature(rawBody, timestampHeader, signatureHeader, signingSecret);
  if (!signed) {
    const rejection = diagnoseSignatureFailure(timestampHeader, signatureHeader);
    console.info('[slack-debug]', 'rejected_401', { ...rejection, bodyBytes });
    return json({ error: 'Unauthorized' }, 401);
  }
  console.info('[slack-debug]', 'signature_ok');

  let payload: SlackEventEnvelope & { challenge?: string };
  try {
    payload = JSON.parse(rawBody) as SlackEventEnvelope & { challenge?: string };
  } catch {
    console.info('[slack-debug]', 'rejected_400');
    return json({ error: 'Invalid JSON' }, 400);
  }

  const event = payload.event;
  const channel = event?.channel;
  console.info('[slack-debug]', 'payload_parsed', {
    type: payload.type,
    eventType: event?.type,
    subtype: event?.subtype,
    channelType: event?.channel_type,
    hasBotId: Boolean(event?.bot_id),
    channelPrefix: typeof channel === 'string' && channel.length > 0 ? channel[0] : undefined,
  });

  if (payload.type === 'url_verification' && typeof payload.challenge === 'string') {
    console.info('[slack-debug]', 'url_verification_ok');
    return json({ challenge: payload.challenge });
  }

  if (payload.type === 'event_callback') {
    after(() => {
      const prediction = predictHandleEarlyReturn(payload);
      console.info('[slack-debug]', 'after_start', { prediction });
      return handleSlackEvent(payload)
        .then(() => {
          console.info('[slack-debug]', 'after_done');
        })
        .catch((error: unknown) => {
          const code = error instanceof Error ? error.message : 'unknown';
          console.info('[slack-debug]', 'after_failed', { code });
          console.error('[slack] event failed', { code });
        });
    });
  }

  return new Response(null, { status: 200 });
}

function diagnoseSignatureFailure(
  timestamp: string | null,
  signature: string | null
): { reason: string; skewSeconds?: number } {
  if (!timestamp || !signature) return { reason: 'missing_headers' };
  if (!/^\d+$/.test(timestamp)) return { reason: 'timestamp_not_numeric' };
  const skewSeconds = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
  if (skewSeconds > MAX_SKEW_SECONDS) return { reason: 'timestamp_skew', skewSeconds };
  return { reason: 'signature_mismatch', skewSeconds };
}

/**
 * Read-only prediction of why handleSlackEvent would return early (or proceed).
 * Does not claim the event id or call the tutor.
 */
function predictHandleEarlyReturn(envelope: SlackEventEnvelope): string {
  const config = slackConfig();
  const hostedPossible = Boolean(envelope.team_id && process.env.SLACK_KEY_SECRET?.trim());
  if (!config && !hostedPossible) return 'resolve_slack_null';
  if (!envelope.event_id) return 'missing_event_id';
  if (!envelope.event) return 'missing_event';

  const event = envelope.event;
  // Hosted installs use empty allowlists; self-hosted uses slackConfig allowlists.
  const allowConfig = config ?? {
    botToken: '',
    signingSecret: '',
    allowedUserIds: new Set<string>(),
    allowedChannelIds: new Set<string>(),
  };

  return predictShouldAnswer(allowConfig, event);
}

function predictShouldAnswer(config: SlackConfig, event: SlackIncomingEvent): string {
  if (event.bot_id) return 'should_answer_false:bot_id';
  if (event.subtype) return 'should_answer_false:subtype';
  if (!userAllowed(config, event.user)) return 'should_answer_false:user_not_allowed';
  if (!channelAllowed(config, event.channel)) return 'should_answer_false:channel_not_allowed';
  if (event.type === 'app_mention') {
    return event.ts && event.channel
      ? 'proceed_to_tutor_and_post'
      : 'should_answer_false:missing_ts_or_channel';
  }
  if (event.type === 'message' && event.channel_type === 'im') {
    return event.ts && event.channel
      ? 'proceed_to_tutor_and_post'
      : 'should_answer_false:missing_ts_or_channel';
  }
  return 'should_answer_false:not_app_mention_or_im';
}
