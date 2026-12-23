import { after } from 'next/server';
import { json } from '@/lib/server/http';
import { grokModelId } from '@/lib/server/grok';
import { hostedSlackConfigured } from '@/lib/server/slack-install';
import { slackConfig, slackSigningSecret, verifySlackSignature } from '@/lib/server/slack';
import { handleSlackEvent, type SlackEventEnvelope } from '@/lib/server/slack-tutor';

export const runtime = 'nodejs';
export const maxDuration = 60;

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
  const signingSecret = slackSigningSecret();
  if (!signingSecret) return json({ error: 'Slack is not configured' }, 503);

  const rawBody = await request.text();
  const signed = verifySlackSignature(
    rawBody,
    request.headers.get('x-slack-request-timestamp'),
    request.headers.get('x-slack-signature'),
    signingSecret
  );
  if (!signed) return json({ error: 'Unauthorized' }, 401);

  let payload: SlackEventEnvelope & { challenge?: string };
  try {
    payload = JSON.parse(rawBody) as SlackEventEnvelope & { challenge?: string };
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  if (payload.type === 'url_verification' && typeof payload.challenge === 'string') {
    return json({ challenge: payload.challenge });
  }

  if (payload.type === 'event_callback') {
    after(() =>
      handleSlackEvent(payload).catch((error: unknown) => {
        const code = error instanceof Error ? error.message : 'unknown';
        console.error('[slack] event failed', { code });
      })
    );
  }

  return new Response(null, { status: 200 });
}
