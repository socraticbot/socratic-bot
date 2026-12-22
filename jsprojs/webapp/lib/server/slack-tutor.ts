import { createHash } from 'node:crypto';
import { Ratelimit } from '@upstash/ratelimit';
import { getBiasForDate } from '@/lib/biases/daily';
import { askGrok, grokModelId } from '@/lib/server/grok';
import { getRedis } from '@/lib/server/redis';
import { loadInstall } from '@/lib/server/slack-install';
import {
  channelAllowed,
  claimSlackEvent,
  plainSlackText,
  postSlackMessage,
  slackBotUserId,
  slackConfig,
  slackThread,
  threadToMessages,
  userAllowed,
  type SlackConfig,
} from '@/lib/server/slack';
import { buildSystemPrompt } from '@/lib/tutor/prompt';
import { trimHistory, type ChatMessage } from '@/lib/tutor/request';
import { CRISIS_REPLIES, crisisLocale } from '@/lib/tutor/safety';

const SLACK_RULE =
  'You are replying in Slack. Use plain sentences. Do not use headings, bullet lists, or Slack formatting.';

const EMPTY_PROMPT = 'What should we look at? One claim, one decision, or today\'s bias.';
const FAILED_REPLY = 'The tutor could not respond. Please try again.';
const NOT_READY = 'Socratic Bot is not configured yet.';
const RATE_LIMITED = 'Too many messages for now. Please take a break and try again in a few minutes.';

let slackLimit: Ratelimit | null | undefined;

async function allowSlackUser(userId: string): Promise<boolean> {
  if (slackLimit === undefined) {
    const redis = getRedis();
    slackLimit = redis
      ? new Ratelimit({ redis, prefix: 'rl:slack:user', limiter: Ratelimit.slidingWindow(40, '10 m') })
      : null;
  }
  if (!slackLimit) return true;
  const result = await slackLimit.limit(userId);
  return result.success;
}

export interface SlackEventEnvelope {
  type?: string;
  event_id?: string;
  team_id?: string;
  event?: SlackIncomingEvent;
}

export interface SlackIncomingEvent {
  type?: string;
  user?: string;
  text?: string;
  ts?: string;
  thread_ts?: string;
  channel?: string;
  channel_type?: string;
  bot_id?: string;
  subtype?: string;
}

interface ResolvedSlack {
  config: SlackConfig;
  apiKey?: string;
}

async function resolveSlack(teamId: string | undefined): Promise<ResolvedSlack | null> {
  const secret = process.env.SLACK_KEY_SECRET?.trim();
  if (teamId && secret) {
    const install = await loadInstall(teamId, secret).catch(() => null);
    if (install) {
      return {
        config: {
          botToken: install.botToken,
          signingSecret: process.env.SLACK_SIGNING_SECRET?.trim() || '',
          allowedUserIds: new Set(),
          allowedChannelIds: new Set(),
        },
        apiKey: install.apiKey,
      };
    }
  }
  const config = slackConfig();
  if (!config) return null;
  return { config, apiKey: process.env.XAI_API_KEY?.trim() };
}

/** Handle one Slack event after the request has already been acknowledged. */
export async function handleSlackEvent(envelope: SlackEventEnvelope): Promise<void> {
  const resolved = await resolveSlack(envelope.team_id);
  if (!resolved || !envelope.event_id || !envelope.event) return;
  if (!(await claimSlackEvent(envelope.event_id))) return;

  const event = envelope.event;
  if (!shouldAnswer(resolved.config, event)) return;

  const channel = event.channel!;
  const threadTs = event.thread_ts ?? (event.type === 'app_mention' ? event.ts : undefined);

  try {
    const reply = await tutorReply(resolved, event, envelope.team_id);
    if (reply) await postSlackMessage(resolved.config.botToken, channel, reply, threadTs);
  } catch (error) {
    const code = error instanceof Error ? error.message : 'unknown';
    console.error('[slack] tutor failed', { code });
    try {
      await postSlackMessage(resolved.config.botToken, channel, FAILED_REPLY, threadTs);
    } catch (postError) {
      const postCode = postError instanceof Error ? postError.message : 'unknown';
      console.error('[slack] reply failed', { code: postCode });
    }
  }
}

function shouldAnswer(config: SlackConfig, event: SlackIncomingEvent): boolean {
  if (event.bot_id || event.subtype) return false;
  if (!userAllowed(config, event.user) || !channelAllowed(config, event.channel)) return false;
  if (event.type === 'app_mention') return Boolean(event.ts && event.channel);
  if (event.type === 'message' && event.channel_type === 'im') return Boolean(event.ts && event.channel);
  return false;
}

async function tutorReply(
  resolved: ResolvedSlack,
  event: SlackIncomingEvent,
  teamId: string | undefined
): Promise<string | null> {
  const config = resolved.config;
  const botUserId = await slackBotUserId(config.botToken).catch(() => undefined);
  const latest = plainSlackText(event.text ?? '', botUserId);
  if (!latest) return EMPTY_PROMPT;

  const crisis = crisisLocale(latest);
  if (crisis) {
    console.info('[slack] crisis reply sent', { locale: crisis });
    return CRISIS_REPLIES[crisis];
  }

  if (!resolved.apiKey) return NOT_READY;
  if (!(await allowSlackUser(`${teamId ?? 'local'}:${event.user!}`))) return RATE_LIMITED;

  const threadTs = event.thread_ts ?? event.ts!;
  const history = await slackThread(config.botToken, event.channel!, threadTs).catch(() => []);
  const messages = conversation(history, botUserId, latest);
  const bias = asksForTodaysBias(latest) ? getBiasForDate(new Date()) : undefined;
  const system = `${buildSystemPrompt(bias)}\n\n${SLACK_RULE}`;
  const reply = await askGrok(system, messages, safetyId(event.user!), resolved.apiKey);
  if (!reply) {
    console.error('[slack] model returned empty reply', { model: grokModelId() });
    return FAILED_REPLY;
  }
  console.info('[slack] replied', { model: grokModelId() });
  return reply;
}

function conversation(
  history: Awaited<ReturnType<typeof slackThread>>,
  botUserId: string | undefined,
  latest: string
): ChatMessage[] {
  const turns = threadToMessages(history, botUserId);
  const last = turns.at(-1);
  if (!last || last.role !== 'user' || last.content !== latest) {
    turns.push({ role: 'user', content: latest.slice(0, 4000) });
  }
  const trimmed = trimHistory(turns);
  return trimmed.length > 0 ? trimmed : [{ role: 'user', content: latest.slice(0, 4000) }];
}

function asksForTodaysBias(text: string): boolean {
  return /\b(today'?s bias|bias of the day)\b/i.test(text);
}

/** Opaque id for the model provider. Never the Slack user id itself. */
function safetyId(userId: string): string {
  return createHash('sha256').update(`slack:${userId}`).digest('hex');
}
