import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/chat/route';
import { getDefaultModel } from '@/lib/models';
import { candidateModels } from '@/lib/server/llm';
import { allowChat } from '@/lib/server/ratelimit';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

vi.mock('@/lib/server/ratelimit', () => ({ allowChat: vi.fn() }));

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
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

function request(messages: { role: string; content: string }[]) {
  return new NextRequest('http://localhost/api/chat', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
}

describe('POST /api/chat', () => {
  let sent: Sent[];

  beforeEach(() => {
    sent = [];
    vi.mocked(allowChat).mockReset().mockResolvedValue(true);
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
    const messages = Array.from({ length: 29 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: `m${i}` }));

    const res = await POST(request(messages));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'What makes you sure?', model: 'gpt-oss-120b' });
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toContain('api.groq.com');
    expect(sent[0].body).toMatchObject({ model: 'openai/gpt-oss-120b', reasoning_effort: 'low', reasoning_format: 'hidden' });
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

  it.each([
    ['en', 'nobody would miss me'],
    ['de', 'Niemand würde mich vermissen'],
    ['es', 'Nadie me extrañaría'],
    ['zh', '没有人会想念我'],
  ] as const)('answers %s crisis language without calling a model', async (locale, content) => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(request([{ role: 'user', content }]));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: CRISIS_REPLIES[locale], model: getDefaultModel().id, safety: 'crisis' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 400 for invalid JSON or an invalid conversation', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const invalidJson = await POST(
      new NextRequest('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{not json',
      })
    );
    expect(invalidJson.status).toBe(400);
    expect(await invalidJson.json()).toEqual({ error: 'Invalid JSON' });

    const empty = await POST(request([]));
    expect(empty.status).toBe(400);
    expect(await empty.json()).toEqual({ error: 'Invalid request' });

    const lastFromAssistant = await POST(request([{ role: 'assistant', content: 'hi' }]));
    expect(lastFromAssistant.status).toBe(400);
    expect(await lastFromAssistant.json()).toEqual({ error: 'Last message must be from the user' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 415 for a non-JSON content type', async () => {
    const res = await POST(
      new NextRequest('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'text/plain' },
        body: 'hi',
      })
    );
    expect(res.status).toBe(415);
    expect(await res.json()).toEqual({ error: 'Expected application/json' });
  });

  it('returns 429 when rate limited', async () => {
    vi.mocked(allowChat).mockResolvedValue(false);
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(request([{ role: 'user', content: 'hi' }]));

    expect(res.status).toBe(429);
    expect((await res.json()).error).toContain('Too many messages');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 502 after every model fails', async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: { message: 'down' } }, { status: 500 }));
    vi.stubGlobal('fetch', fetchMock);

    const res = await POST(request([{ role: 'user', content: 'hi' }]));

    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({
      error: 'The tutor could not respond. Please try again.',
      code: expect.stringContaining('500'),
    });
    expect(fetchMock).toHaveBeenCalledTimes(candidateModels(getDefaultModel()).length);
  });

  it('returns 502 when every model returns an empty reply', async () => {
    vi.stubGlobal('fetch', async () => chatCompletion(''));

    const res = await POST(request([{ role: 'user', content: 'hi' }]));

    expect(res.status).toBe(502);
    expect((await res.json()).code).toMatch(/^empty:/);
  });
});
