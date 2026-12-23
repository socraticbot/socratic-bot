import { createHash } from 'node:crypto';
import { NextRequest } from 'next/server';
import { getBiasBySlug } from '@/lib/biases/data';
import { askGrok, grokModelId } from '@/lib/server/grok';
import { json } from '@/lib/server/http';
import { allowChat } from '@/lib/server/ratelimit';
import { buildSystemPrompt } from '@/lib/tutor/prompt';
import { parseChatRequest } from '@/lib/tutor/request';
import { CRISIS_REPLIES, crisisLocale } from '@/lib/tutor/safety';

export const runtime = 'nodejs';
export const maxDuration = 60;

/** Describe the bring-your-own-key tutor API. Never returns a secret. */
export async function GET() {
  return json({
    endpoint: '/api/tutor',
    method: 'POST',
    auth: 'Authorization: Bearer <your Grok API key>',
    model: grokModelId(),
  });
}

/**
 * Socratic reply using the caller's own API key.
 * The key is used for this request only. It is not stored or logged.
 */
export async function POST(request: NextRequest) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Expected application/json' }, 415);
  }

  const apiKey = bearerToken(request.headers.get('authorization'));
  if (!apiKey) return json({ error: 'Send your Grok API key as Authorization: Bearer <key>' }, 401);

  if (!(await allowChat(request))) {
    return json({ error: 'Too many messages for now. Please take a break and try again in a few minutes.' }, 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const parsed = parseChatRequest(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);

  const { messages, biasSlug, locale = 'en' } = parsed.data;
  const bias = biasSlug ? getBiasBySlug(biasSlug) : undefined;
  const crisis = crisisLocale(messages[messages.length - 1].content);
  if (crisis) {
    console.info('[tutor] crisis reply sent', { locale: crisis });
    return json({ reply: CRISIS_REPLIES[crisis], model: grokModelId(), safety: 'crisis' });
  }

  try {
    const reply = await askGrok(buildSystemPrompt(bias, locale), messages, apiSafetyId(), apiKey);
    if (!reply) {
      console.error('[tutor] model returned empty reply', { model: grokModelId() });
      return json({ error: 'The tutor could not respond. Please try again.' }, 502);
    }
    return json({ reply, model: grokModelId() });
  } catch (error) {
    const code = error instanceof Error ? error.name : 'unknown';
    console.error('[tutor] model call failed', { code });
    return json({ error: 'The tutor could not respond. Please try again.', code }, 502);
  }
}

function bearerToken(header: string | null): string | null {
  if (!header?.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token || null;
}

function apiSafetyId(): string {
  return createHash('sha256').update('socratic-tutor-api').digest('hex');
}
