import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { getRedis } from '@/lib/server/redis';

const SETUP_TTL_SECONDS = 60 * 60;
const BOT_SCOPES = [
  'app_mentions:read',
  'chat:write',
  'channels:history',
  'groups:history',
  'im:history',
].join(',');

export interface SlackInstall {
  teamId: string;
  botToken: string;
  botUserId?: string;
  apiKey?: string;
}

interface StoredInstall {
  teamId: string;
  botToken: string;
  botUserId?: string;
  apiKey?: string;
  setupHash: string;
}

const memory = new Map<string, StoredInstall>();

export function hostedSlackConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(
    env.SLACK_CLIENT_ID?.trim() &&
      env.SLACK_CLIENT_SECRET?.trim() &&
      env.SLACK_SIGNING_SECRET?.trim() &&
      env.SLACK_KEY_SECRET?.trim()
  );
}

export function slackRedirectUri(env: Record<string, string | undefined> = process.env): string {
  const base = env.NEXT_PUBLIC_APP_URL?.trim() || 'https://www.socratic.bot';
  return `${base.replace(/\/$/, '')}/api/slack/oauth`;
}

export function slackAuthorizeUrl(env: Record<string, string | undefined> = process.env): string | null {
  const clientId = env.SLACK_CLIENT_ID?.trim();
  if (!clientId || !hostedSlackConfigured(env)) return null;
  const url = new URL('https://slack.com/oauth/v2/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('scope', BOT_SCOPES);
  url.searchParams.set('redirect_uri', slackRedirectUri(env));
  return url.toString();
}

export function newSetupToken(): string {
  return randomBytes(24).toString('base64url');
}

export function hashSetupToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function setupTokenMatches(token: string, hash: string): boolean {
  const actual = Buffer.from(hashSetupToken(token));
  const expected = Buffer.from(hash);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function keyBytes(secret: string): Buffer {
  return createHash('sha256').update(secret).digest();
}

export function encryptSecret(plain: string, secret: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', keyBytes(secret), iv);
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

export function decryptSecret(payload: string, secret: string): string {
  const [version, iv, tag, encrypted] = payload.split('.');
  if (version !== 'v1' || !iv || !tag || !encrypted) throw new Error('bad_secret');
  const decipher = createDecipheriv('aes-256-gcm', keyBytes(secret), Buffer.from(iv, 'base64url'));
  decipher.setAuthTag(Buffer.from(tag, 'base64url'));
  return Buffer.concat([decipher.update(Buffer.from(encrypted, 'base64url')), decipher.final()]).toString('utf8');
}

function installKey(teamId: string): string {
  return `slack:install:${teamId}`;
}

async function readStored(teamId: string): Promise<StoredInstall | null> {
  const redis = getRedis();
  if (redis) return (await redis.get<StoredInstall>(installKey(teamId))) ?? null;
  return memory.get(teamId) ?? null;
}

async function writeStored(record: StoredInstall): Promise<void> {
  const redis = getRedis();
  if (redis) {
    await redis.set(installKey(record.teamId), record);
    return;
  }
  memory.set(record.teamId, record);
}

/** Test helper. */
export function resetSlackInstalls(): void {
  memory.clear();
}

export async function saveInstall(install: SlackInstall, setupToken: string, secret: string): Promise<void> {
  await writeStored({
    teamId: install.teamId,
    botToken: encryptSecret(install.botToken, secret),
    botUserId: install.botUserId,
    apiKey: install.apiKey ? encryptSecret(install.apiKey, secret) : undefined,
    setupHash: hashSetupToken(setupToken),
  });
}

export async function loadInstall(teamId: string, secret: string): Promise<(SlackInstall & { setupHash: string }) | null> {
  const stored = await readStored(teamId);
  if (!stored) return null;
  return {
    teamId: stored.teamId,
    botToken: decryptSecret(stored.botToken, secret),
    botUserId: stored.botUserId,
    apiKey: stored.apiKey ? decryptSecret(stored.apiKey, secret) : undefined,
    setupHash: stored.setupHash,
  };
}

export async function saveInstallApiKey(teamId: string, setupToken: string, apiKey: string, secret: string): Promise<boolean> {
  const current = await loadInstall(teamId, secret);
  if (!current || !setupTokenMatches(setupToken, current.setupHash)) return false;
  await writeStored({
    teamId,
    botToken: encryptSecret(current.botToken, secret),
    botUserId: current.botUserId,
    apiKey: encryptSecret(apiKey, secret),
    setupHash: current.setupHash,
  });
  return true;
}

export async function exchangeSlackCode(code: string, env: Record<string, string | undefined> = process.env): Promise<SlackInstall> {
  const body = new URLSearchParams({
    code,
    client_id: env.SLACK_CLIENT_ID!.trim(),
    client_secret: env.SLACK_CLIENT_SECRET!.trim(),
    redirect_uri: slackRedirectUri(env),
  });
  const response = await fetch('https://slack.com/api/oauth.v2.access', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8' },
    body,
  });
  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    access_token?: string;
    bot_user_id?: string;
    team?: { id?: string };
  };
  if (!data.ok || !data.access_token || !data.team?.id) {
    throw new Error(data.error || 'oauth_failed');
  }
  return { teamId: data.team.id, botToken: data.access_token, botUserId: data.bot_user_id };
}

/** Confirm the key can call Grok, without keeping the response. */
export async function grokKeyWorks(apiKey: string, env: Record<string, string | undefined> = process.env): Promise<boolean> {
  const base = env.XAI_BASE_URL?.trim() || 'https://api.grok.com/v1';
  const response = await fetch(`${base.replace(/\/$/, '')}/models`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  return response.ok;
}

export { SETUP_TTL_SECONDS };
