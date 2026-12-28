import { createHmac } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { GET, POST } from '@/app/api/slack/events/route';
import { AVAILABLE_MODELS } from '@/lib/models';
import { askGrok } from '@/lib/server/grok';
import { decryptSecret, encryptSecret } from '@/lib/server/slack-install';
import {
  channelAllowed,
  plainSlackText,
  resetSlackEvents,
  slackConfig,
  threadToMessages,
  userAllowed,
  verifySlackSignature,
} from '@/lib/server/slack';
import { handleSlackEvent } from '@/lib/server/slack-tutor';

const SECRET = 'slack-signing-secret';

function sign(body: string, timestamp: string, secret = SECRET): string {
  return `v0=${createHmac('sha256', secret).update(`v0:${timestamp}:${body}`).digest('hex')}`;
}

function slackEnv() {
  vi.stubEnv('SLACK_BOT_TOKEN', 'xoxb-test');
  vi.stubEnv('SLACK_SIGNING_SECRET', SECRET);
  vi.stubEnv('SLACK_ALLOWED_USER_IDS', 'UADA, USECOND');
  vi.stubEnv('SLACK_ALLOWED_CHANNEL_IDS', '');
  vi.stubEnv('XAI_API_KEY', 'xai-test');
  vi.stubEnv('SLACK_GROK_MODEL', '');
  vi.stubEnv('XAI_BASE_URL', '');
}

afterEach(() => {
  resetSlackEvents();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('slack config', () => {
  it('runs for one workspace with a bot token and signing secret', () => {
    expect(slackConfig({})).toBeNull();
    const open = slackConfig({
      SLACK_BOT_TOKEN: 'xoxb-test',
      SLACK_SIGNING_SECRET: SECRET,
    });
    expect(open).not.toBeNull();
    expect(userAllowed(open!, 'UANY')).toBe(true);
  });

  it('allows only listed users, and any channel when no channel list is set', () => {
    const config = slackConfig({
      SLACK_BOT_TOKEN: 'xoxb-test',
      SLACK_SIGNING_SECRET: SECRET,
      SLACK_ALLOWED_USER_IDS: 'UADA,USECOND',
    })!;
    expect(userAllowed(config, 'UADA')).toBe(true);
    expect(userAllowed(config, 'UOTHER')).toBe(false);
    expect(channelAllowed(config, 'CAI')).toBe(true);
    const narrowed = slackConfig({
      SLACK_BOT_TOKEN: 'xoxb-test',
      SLACK_SIGNING_SECRET: SECRET,
      SLACK_ALLOWED_USER_IDS: 'UADA',
      SLACK_ALLOWED_CHANNEL_IDS: 'CAI',
    })!;
    expect(channelAllowed(narrowed, 'COTHER')).toBe(false);
  });
});

describe('slack signatures', () => {
  it('accepts a fresh signature and rejects a bad or stale one', () => {
    const body = '{"type":"url_verification"}';
    const timestamp = '1700000000';
    const signature = sign(body, timestamp);
    expect(verifySlackSignature(body, timestamp, signature, SECRET, 1700000000)).toBe(true);
    expect(verifySlackSignature(body, timestamp, 'v0=deadbeef', SECRET, 1700000000)).toBe(false);
    expect(verifySlackSignature(body, timestamp, signature, SECRET, 1700000000 + 60 * 6)).toBe(false);
  });
});

describe('slack text', () => {
  it('drops the bot mention and unwraps Slack markup', () => {
    expect(plainSlackText('<@UBOT> is this a small sample? see <https://example.com|the note>', 'UBOT')).toBe(
      'is this a small sample? see the note'
    );
  });

  it('turns a thread into tutor turns and merges back-to-back speakers', () => {
    const turns = threadToMessages(
      [
        { user: 'UADA', text: '<@UBOT> three reviews came in' },
        { user: 'USECOND', text: 'I would wait for more' },
        { user: 'UBOT', bot_id: 'B1', text: 'How many cases is that based on?' },
        { subtype: 'channel_join', user: 'UADA', text: 'joined' },
      ],
      'UBOT'
    );
    expect(turns).toEqual([
      { role: 'user', content: 'three reviews came in\nI would wait for more' },
      { role: 'assistant', content: 'How many cases is that based on?' },
    ]);
  });
});

describe('slack secrets', () => {
  it('encrypts a stored key and reads it back', () => {
    const sealed = encryptSecret('workspace-key', 'server-secret');
    expect(sealed).not.toContain('workspace-key');
    expect(decryptSecret(sealed, 'server-secret')).toBe('workspace-key');
  });
});

describe('public models', () => {
  it('does not offer Grok on the public allowlist', () => {
    expect(AVAILABLE_MODELS.some((model) => /grok/i.test(model.id) || /grok/i.test(model.upstreamId))).toBe(false);
  });
});

describe('askGrok', () => {
  it('calls the Grok API with storage off', async () => {
    slackEnv();
    const calls: { url: string; body: Record<string, unknown> }[] = [];
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      calls.push({ url: String(url), body: JSON.parse(String(init.body)) });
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
              content: [{ type: 'output_text', text: 'What makes three reviews enough?' }],
            },
          ],
          usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const reply = await askGrok('Ask one question.', [{ role: 'user', content: 'Is this the best restaurant?' }], 'abc', 'xai-test');
    expect(reply).toBe('What makes three reviews enough?');
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toContain('https://api.grok.com/v1/responses');
    expect(calls[0].body).toMatchObject({
      model: 'grok-4.7',
      store: false,
      reasoning: { effort: 'low' },
    });
  });
});

describe('POST /api/slack/events', () => {
  it('answers the Slack URL check and rejects an unsigned request', async () => {
    slackEnv();
    const body = JSON.stringify({ type: 'url_verification', challenge: 'challenge-token' });
    const timestamp = String(Math.floor(Date.now() / 1000));
    const ok = await POST(
      new NextRequest('http://localhost/api/slack/events', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-slack-request-timestamp': timestamp,
          'x-slack-signature': sign(body, timestamp),
        },
        body,
      })
    );
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ challenge: 'challenge-token' });

    const denied = await POST(
      new NextRequest('http://localhost/api/slack/events', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body,
      })
    );
    expect(denied.status).toBe(401);
  });

  it('reports setup without secrets', async () => {
    slackEnv();
    const res = await GET();
    expect(await res.json()).toEqual({ slack: true, hosted: false, model: 'grok-4.7' });
  });
});

describe('handleSlackEvent', () => {
  it('replies in the thread with Grok when an allowed user mentions the bot', async () => {
    slackEnv();
    const posted: Record<string, string>[] = [];
    vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
      const href = String(url);
      if (href.includes('api.grok.com')) {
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
                content: [{ type: 'output_text', text: 'How many cases is that based on?' }],
              },
            ],
            usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      const params = new URLSearchParams(String(init?.body ?? ''));
      if (href.endsWith('/auth.test')) {
        return Response.json({ ok: true, user_id: 'UBOT' });
      }
      if (href.endsWith('/conversations.replies')) {
        return Response.json({
          ok: true,
          messages: [{ user: 'UADA', text: '<@UBOT> three five-star reviews, so it is the best restaurant' }],
        });
      }
      if (href.endsWith('/chat.postMessage')) {
        posted.push(Object.fromEntries(params));
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
    });

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'Ev1',
      event: {
        type: 'app_mention',
        user: 'UADA',
        text: '<@UBOT> three five-star reviews, so it is the best restaurant',
        ts: '111.222',
        channel: 'CAI',
      },
    });

    expect(posted).toEqual([
      {
        channel: 'CAI',
        text: 'How many cases is that based on?',
        thread_ts: '111.222',
      },
    ]);

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'Ev1',
      event: {
        type: 'app_mention',
        user: 'UADA',
        text: '<@UBOT> three five-star reviews, so it is the best restaurant',
        ts: '111.222',
        channel: 'CAI',
      },
    });
    expect(posted).toHaveLength(1);
  });

  it('ignores a mention from someone outside the allowlist', async () => {
    slackEnv();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'Ev2',
      event: {
        type: 'app_mention',
        user: 'USTRANGER',
        text: '<@UBOT> hello',
        ts: '1.2',
        channel: 'CAI',
      },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends the crisis reply and does not call Grok', async () => {
    slackEnv();
    const posted: string[] = [];
    vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
      const href = String(url);
      if (href.includes('api.grok.com')) throw new Error('grok should not be called');
      if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
      if (href.endsWith('/chat.postMessage')) {
        posted.push(new URLSearchParams(String(init?.body ?? '')).get('text') ?? '');
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
    });

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'Ev3',
      event: {
        type: 'message',
        channel_type: 'im',
        user: 'USECOND',
        text: 'nobody would miss me',
        ts: '3.4',
        channel: 'DADA',
      },
    });

    expect(posted).toHaveLength(1);
    expect(posted[0]).toContain('findahelpline.com');
    expect(posted[0]).not.toContain('?');
  });

  it('sends multilingual crisis replies without calling Grok', async () => {
    slackEnv();
    const cases = [
      { event_id: 'EvDe', text: 'Niemand würde mich vermissen', needle: 'findahelpline.com' },
      { event_id: 'EvEs', text: 'Nadie me extrañaría', needle: 'findahelpline.com' },
      { event_id: 'EvZh', text: '没有人会想念我', needle: 'findahelpline.com' },
    ];

    for (const c of cases) {
      const posted: string[] = [];
      vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
        const href = String(url);
        if (href.includes('api.grok.com')) throw new Error('grok should not be called');
        if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
        if (href.endsWith('/chat.postMessage')) {
          posted.push(new URLSearchParams(String(init?.body ?? '')).get('text') ?? '');
          return Response.json({ ok: true });
        }
        return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
      });

      await handleSlackEvent({
        type: 'event_callback',
        event_id: c.event_id,
        event: {
          type: 'message',
          channel_type: 'im',
          user: 'UADA',
          text: c.text,
          ts: '9.9',
          channel: 'DADA',
        },
      });

      expect(posted, c.event_id).toHaveLength(1);
      expect(posted[0]).toContain(c.needle);
      expect(posted[0]).not.toMatch(/[?？]/);
    }
  });

  it('ignores bot messages and subtype events', async () => {
    slackEnv();
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'EvBot',
      event: {
        type: 'message',
        channel_type: 'im',
        user: 'UADA',
        bot_id: 'BOTHER',
        text: 'hello from a bot',
        ts: '1.1',
        channel: 'DADA',
      },
    });
    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'EvSub',
      event: {
        type: 'message',
        channel_type: 'im',
        subtype: 'message_changed',
        user: 'UADA',
        text: 'edited',
        ts: '1.2',
        channel: 'DADA',
      },
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('tells the user when no API key is configured', async () => {
    slackEnv();
    vi.stubEnv('XAI_API_KEY', '');
    const posted: string[] = [];
    vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
      const href = String(url);
      if (href.includes('api.grok.com')) throw new Error('grok should not be called');
      if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
      if (href.endsWith('/chat.postMessage')) {
        posted.push(new URLSearchParams(String(init?.body ?? '')).get('text') ?? '');
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
    });

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'EvNoKey',
      event: {
        type: 'app_mention',
        user: 'UADA',
        text: '<@UBOT> is this fair?',
        ts: '5.5',
        channel: 'CAI',
      },
    });

    expect(posted).toEqual(['Socratic Bot is not configured yet.']);
  });

  it('falls back when the model fails or returns an empty reply', async () => {
    slackEnv();
    const posted: string[] = [];
    let grokCalls = 0;
    vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
      const href = String(url);
      if (href.includes('api.grok.com')) {
        grokCalls += 1;
        if (grokCalls === 1) {
          return new Response(JSON.stringify({ error: { message: 'down' } }), { status: 500 });
        }
        return new Response(
          JSON.stringify({
            id: 'resp_empty',
            object: 'response',
            created_at: 0,
            model: 'grok-4.7',
            status: 'completed',
            output: [
              {
                type: 'message',
                id: 'msg_empty',
                role: 'assistant',
                status: 'completed',
                content: [{ type: 'output_text', text: '   ' }],
              },
            ],
            usage: { input_tokens: 1, output_tokens: 0, total_tokens: 1 },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      const params = new URLSearchParams(String(init?.body ?? ''));
      if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
      if (href.endsWith('/conversations.replies')) {
        return Response.json({
          ok: true,
          messages: [{ user: 'UADA', text: '<@UBOT> is this sample large enough?' }],
        });
      }
      if (href.endsWith('/chat.postMessage')) {
        posted.push(params.get('text') ?? '');
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
    });

    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'EvFail',
      event: {
        type: 'app_mention',
        user: 'UADA',
        text: '<@UBOT> is this sample large enough?',
        ts: '6.6',
        channel: 'CAI',
      },
    });
    await handleSlackEvent({
      type: 'event_callback',
      event_id: 'EvEmpty',
      event: {
        type: 'app_mention',
        user: 'UADA',
        text: '<@UBOT> is this sample large enough?',
        ts: '6.7',
        channel: 'CAI',
      },
    });

    expect(posted).toEqual([
      'The tutor could not respond. Please try again.',
      'The tutor could not respond. Please try again.',
    ]);
  });

  it('rate-limits a busy Slack user', async () => {
    slackEnv();
    vi.resetModules();
    vi.doMock('@/lib/server/redis', () => ({
      getRedis: () => ({
        // claimSlackEvent uses set NX; rate limiter uses its own client API.
        set: async () => 'OK',
      }),
    }));
    vi.doMock('@upstash/ratelimit', () => ({
      Ratelimit: class {
        static slidingWindow() {
          return {};
        }
        static fixedWindow() {
          return {};
        }
        async limit() {
          return { success: false };
        }
      },
    }));

    try {
      const { handleSlackEvent: limitedHandle } = await import('@/lib/server/slack-tutor');
      const { resetSlackEvents: resetEvents } = await import('@/lib/server/slack');
      resetEvents();
      const posted: string[] = [];
      vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
        const href = String(url);
        if (href.includes('api.grok.com')) throw new Error('grok should not be called when limited');
        if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
        if (href.endsWith('/chat.postMessage')) {
          posted.push(new URLSearchParams(String(init?.body ?? '')).get('text') ?? '');
          return Response.json({ ok: true });
        }
        return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
      });

      await limitedHandle({
        type: 'event_callback',
        event_id: 'EvRate',
        event: {
          type: 'message',
          channel_type: 'im',
          user: 'UADA',
          text: 'is this a fair sample?',
          ts: '7.7',
          channel: 'DADA',
        },
      });

      expect(posted).toEqual([
        'Too many messages for now. Please take a break and try again in a few minutes.',
      ]);
    } finally {
      vi.doUnmock('@/lib/server/redis');
      vi.doUnmock('@upstash/ratelimit');
      vi.resetModules();
    }
  });
});
