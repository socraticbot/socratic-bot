import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const allowChat = vi.fn<(request: Request) => Promise<boolean>>(async () => true);

vi.mock('@/lib/server/ratelimit', () => ({
  allowChat: (request: Request) => allowChat(request),
  clientKey: () => 'test',
}));

import { POST } from '@/app/api/chat/route';

type Sent = { url: string; body: Record<string, unknown> };

function chatCompletion(text: string) {
  return new Response(
    JSON.stringify({
      id: 'x',
      object: 'chat.completion',
      created: 0,
      model: 'm',
      choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
}

function request(
  messages: { role: string; content: string }[],
  init?: { contentType?: string | null; body?: string },
) {
  const headers = new Headers();
  if (init?.contentType !== null) {
    headers.set('content-type', init?.contentType ?? 'application/json');
  }
  return new NextRequest('http://localhost/api/chat', {
    method: 'POST',
    headers,
    body: init?.body ?? JSON.stringify({ messages }),
  });
}

describe('POST /api/chat', () => {
  let sent: Sent[];

  beforeEach(() => {
    sent = [];
    allowChat.mockReset();
    allowChat.mockResolvedValue(true);
    vi.stubEnv('GROQ_API_KEY', 'test');
    vi.stubEnv('OPENROUTER_API_KEY', 'test');
    vi.stubEnv('AI_GATEWAY_API_KEY', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('answers turn 15 of a conversation through Groq, with short hidden reasoning', async () => {
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      sent.push({ url: String(url), body: JSON.parse(String(init.body)) });
      return chatCompletion('What makes you sure?');
    });
    const messages = Array.from({ length: 29 }, (_, i) => ({
      role: i % 2 ? 'assistant' : 'user',
      content: `m${i}`,
    }));

    const res = await POST(request(messages));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'What makes you sure?', model: 'gpt-oss-120b' });
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toContain('api.groq.com');
    expect(sent[0].body).toMatchObject({
      model: 'openai/gpt-oss-120b',
      reasoning_effort: 'low',
      reasoning_format: 'hidden',
    });
  });

  it('falls back to OpenRouter with data collection denied when Groq is rate limited', async () => {
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      sent.push({ url: String(url), body: JSON.parse(String(init.body)) });
      if (String(url).includes('groq')) {
        return new Response(JSON.stringify({ error: { message: 'rate limit' } }), { status: 429 });
      }
      return chatCompletion('Why do you think so?');
    });

    const res = await POST(request([{ role: 'user', content: 'hi' }]));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'Why do you think so?', model: 'openrouter-free' });
    const openrouter = sent.find((s) => s.url.includes('openrouter.ai'));
    expect(openrouter?.body).toMatchObject({
      model: 'openai/gpt-oss-120b:free',
      provider: { data_collection: 'deny' },
      reasoning: { effort: 'low', exclude: true },
    });
  });

  it('short-circuits crisis language without calling any model', async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error('model must not be called for crisis');
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(request([{ role: 'user', content: 'nobody would miss me' }]));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.safety).toBe('crisis');
    expect(body.reply).toContain('findahelpline.com');
    expect(body.reply).not.toContain('?');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 415 when content-type is not JSON', async () => {
    const res = await POST(
      request([{ role: 'user', content: 'hi' }], { contentType: 'text/plain', body: 'hi' }),
    );
    expect(res.status).toBe(415);
    expect(await res.json()).toEqual({ error: 'Expected application/json' });
  });

  it('returns 400 for invalid JSON or an invalid body', async () => {
    const badJson = await POST(
      request([], { body: '{not-json' }),
    );
    expect(badJson.status).toBe(400);
    expect(await badJson.json()).toEqual({ error: 'Invalid JSON' });

    const badBody = await POST(request([{ role: 'assistant', content: 'only assistant' }]));
    expect(badBody.status).toBe(400);
    expect(await badBody.json()).toMatchObject({ error: expect.any(String) });
  });

  it('returns 429 when the chat rate limiter rejects the request', async () => {
    allowChat.mockResolvedValue(false);
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(request([{ role: 'user', content: 'hi' }]));

    expect(res.status).toBe(429);
    expect(await res.json()).toMatchObject({
      error: expect.stringContaining('Too many messages'),
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 502 when every candidate model fails', async () => {
    vi.stubGlobal('fetch', async () => {
      return new Response(JSON.stringify({ error: { message: 'down' } }), { status: 500 });
    });

    const res = await POST(request([{ role: 'user', content: 'is this fair?' }]));

    expect(res.status).toBe(502);
    const body = await res.json();
    expect(body.error).toContain('could not respond');
    expect(body.code).toBeTruthy();
  });
});
