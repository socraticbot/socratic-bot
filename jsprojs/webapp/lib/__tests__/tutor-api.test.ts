import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { GET, POST } from '@/app/api/tutor/route';

function grokReply(text: string) {
  return new Response(
    JSON.stringify({
      id: 'resp_1',
      object: 'response',
      created_at: 0,
      model: 'grok-4.7',
      status: 'completed',
      output: [
        {
          type: 'message',
          id: 'msg_1',
          role: 'assistant',
          status: 'completed',
          content: [{ type: 'output_text', text }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

function request(body: unknown, key?: string) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (key) headers.authorization = `Bearer ${key}`;
  return new NextRequest('http://localhost/api/tutor', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('POST /api/tutor', () => {
  it('describes the API without a secret', async () => {
    const res = await GET();
    expect(await res.json()).toMatchObject({ endpoint: '/api/tutor', method: 'POST' });
  });

  it('rejects a request with no caller key', async () => {
    const res = await POST(request({ messages: [{ role: 'user', content: 'Is this a small sample?' }] }));
    expect(res.status).toBe(401);
  });

  it('asks Grok with the caller key and does not need a server key', async () => {
    vi.stubEnv('XAI_API_KEY', '');
    const calls: { url: string; auth: string | null; body: Record<string, unknown> }[] = [];
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      const headers = new Headers(init.headers);
      calls.push({
        url: String(url),
        auth: headers.get('authorization'),
        body: JSON.parse(String(init.body)),
      });
      return grokReply('How many cases is that based on?');
    });

    const res = await POST(
      request({ messages: [{ role: 'user', content: 'Three reviews, so it is the best restaurant.' }] }, 'caller-key')
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'How many cases is that based on?', model: 'grok-4.7' });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toContain('/responses');
    expect(calls[0].auth).toBe('Bearer caller-key');
    expect(calls[0].body).toMatchObject({ store: false });
  });

  it('returns the crisis reply and does not call the model', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const res = await POST(request({ messages: [{ role: 'user', content: 'nobody would miss me' }] }, 'caller-key'));
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.safety).toBe('crisis');
    expect(data.reply).toContain('findahelpline.com');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
