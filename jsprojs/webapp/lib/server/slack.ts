import { createHmac, timingSafeEqual } from 'node:crypto';
import { getRedis } from '@/lib/server/redis';

const SLACK_API = 'https://slack.com/api';
const MAX_SKEW_SECONDS = 60 * 5;
const EVENT_TTL_SECONDS = 60 * 60;
const MAX_THREAD_PAGES = 3;

export interface SlackConfig {
  botToken: string;
  signingSecret: string;
  allowedUserIds: Set<string>;
  allowedChannelIds: Set<string>;
}

export function slackSigningSecret(env: Record<string, string | undefined> = process.env): string | null {
  return env.SLACK_SIGNING_SECRET?.trim() || null;
}

/**
 * Single-workspace settings for a self-hosted bot.
 * The allowlist is optional. Leave it empty to answer anyone in the workspace.
 */
export function slackConfig(env: Record<string, string | undefined> = process.env): SlackConfig | null {
  const botToken = env.SLACK_BOT_TOKEN?.trim();
  const signingSecret = slackSigningSecret(env);
  if (!botToken || !signingSecret) return null;
  return {
    botToken,
    signingSecret,
    allowedUserIds: idSet(env.SLACK_ALLOWED_USER_IDS),
    allowedChannelIds: idSet(env.SLACK_ALLOWED_CHANNEL_IDS),
  };
}

function idSet(value: string | undefined): Set<string> {
  return new Set(
    (value ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
  );
}

/**
 * True when the request was signed by Slack in the last five minutes.
 * `rawBody` must be the exact bytes Slack sent, before JSON parsing.
 */
export function verifySlackSignature(
  rawBody: string,
  timestamp: string | null,
  signature: string | null,
  signingSecret: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): boolean {
  if (!timestamp || !signature || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > MAX_SKEW_SECONDS) return false;
  const expected = `v0=${createHmac('sha256', signingSecret).update(`v0:${timestamp}:${rawBody}`).digest('hex')}`;
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Empty user allowlist means anyone in the workspace may call the bot. */
export function userAllowed(config: SlackConfig, userId: string | undefined): boolean {
  if (!userId) return false;
  return config.allowedUserIds.size === 0 || config.allowedUserIds.has(userId);
}

/** Empty channel allowlist means every channel the bot has been invited to. */
export function channelAllowed(config: SlackConfig, channelId: string | undefined): boolean {
  if (!channelId) return false;
  return config.allowedChannelIds.size === 0 || config.allowedChannelIds.has(channelId);
}

/** Turn Slack markup into plain text and drop the bot mention. */
export function plainSlackText(text: string, botUserId?: string): string {
  const withoutBot = botUserId ? text.replaceAll(`<@${botUserId}>`, ' ') : text;
  return withoutBot
    .replace(/<@([A-Z0-9]+)(?:\|[^>]+)?>/g, '@$1')
    .replace(/<#([A-Z0-9]+)\|([^>]+)>/g, '#$2')
    .replace(/<!subteam\^[A-Z0-9]+(?:\|([^>]+))?>/g, (_, name: string | undefined) => name ?? '')
    .replace(/<(https?:[^|>]+)\|([^>]+)>/g, '$2')
    .replace(/<(https?:[^>]+)>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export interface SlackHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface SlackThreadMessage {
  user?: string;
  bot_id?: string;
  text?: string;
  subtype?: string;
  ts?: string;
}

/** Map a Slack thread to tutor turns. Bot messages become the assistant. */
export function threadToMessages(
  messages: SlackThreadMessage[],
  botUserId: string | undefined
): SlackHistoryMessage[] {
  const turns: SlackHistoryMessage[] = [];
  for (const message of messages) {
    if (message.subtype && message.subtype !== 'file_share') continue;
    const fromBot = Boolean(message.bot_id) || (botUserId !== undefined && message.user === botUserId);
    const content = plainSlackText(message.text ?? '', botUserId).slice(0, 4000);
    if (!content) continue;
    const role = fromBot ? 'assistant' : 'user';
    const previous = turns.at(-1);
    if (previous?.role === role) {
      previous.content = `${previous.content}\n${content}`.slice(0, 4000);
    } else {
      turns.push({ role, content });
    }
  }
  return turns;
}

const seenEvents = new Map<string, number>();

/** Remember an event id for an hour. False means this delivery is a duplicate. */
export async function claimSlackEvent(eventId: string): Promise<boolean> {
  const redis = getRedis();
  if (redis) {
    const stored = await redis.set(`slack:event:${eventId}`, '1', { nx: true, ex: EVENT_TTL_SECONDS });
    return stored === 'OK';
  }
  const now = Date.now();
  for (const [id, at] of seenEvents) {
    if (now - at > EVENT_TTL_SECONDS * 1000) seenEvents.delete(id);
  }
  if (seenEvents.has(eventId)) return false;
  seenEvents.set(eventId, now);
  return true;
}

/** Test helper: forget in-memory event ids. */
export function resetSlackEvents(): void {
  seenEvents.clear();
}

async function slackApi(
  token: string,
  method: string,
  body: Record<string, string>
): Promise<Record<string, unknown>> {
  const response = await fetch(`${SLACK_API}/${method}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
    },
    body: new URLSearchParams(body),
  });
  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok || data.ok !== true) {
    const code = typeof data.error === 'string' ? data.error : `http_${response.status}`;
    throw new Error(code);
  }
  return data;
}

/** Bot user id for this token, or undefined if Slack does not return one. */
export async function slackBotUserId(token: string): Promise<string | undefined> {
  const data = await slackApi(token, 'auth.test', {});
  return typeof data.user_id === 'string' ? data.user_id : undefined;
}

/** Thread messages, oldest first. A missing thread falls back to an empty list. */
export async function slackThread(
  token: string,
  channel: string,
  threadTs: string
): Promise<SlackThreadMessage[]> {
  const messages: SlackThreadMessage[] = [];
  let cursor = '';
  for (let page = 0; page < MAX_THREAD_PAGES; page++) {
    const body: Record<string, string> = { channel, ts: threadTs, limit: '100' };
    if (cursor) body.cursor = cursor;
    const data = await slackApi(token, 'conversations.replies', body);
    const batch = Array.isArray(data.messages) ? (data.messages as SlackThreadMessage[]) : [];
    messages.push(...batch);
    const next = data.response_metadata as { next_cursor?: string } | undefined;
    cursor = next?.next_cursor ?? '';
    if (!cursor) break;
  }
  return messages;
}

export async function postSlackMessage(
  token: string,
  channel: string,
  text: string,
  threadTs?: string
): Promise<void> {
  const body: Record<string, string> = { channel, text };
  if (threadTs) body.thread_ts = threadTs;
  await slackApi(token, 'chat.postMessage', body);
}
