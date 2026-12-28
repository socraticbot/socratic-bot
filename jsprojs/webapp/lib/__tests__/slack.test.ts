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
import { handleSlackEvent, type SlackIncomingEvent } from '@/lib/server/slack-tutor';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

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

  describe('edge cases', () => {
    let seq = 0;
    const send = (event: Partial<SlackIncomingEvent> = {}, handle = handleSlackEvent) =>
      handle({
        type: 'event_callback',
        event_id: `EvEdge${++seq}`,
        event: {
          type: 'message',
          channel_type: 'im',
          user: 'UADA',
          text: 'three five-star reviews, so it is the best restaurant',
          ts: '9.9',
          channel: 'DADA',
          ...event,
        },
      });

    function stubSlack(grok: () => Response = () => new Response('{}', { status: 500 })) {
      const posted: string[] = [];
      const grokCalls: string[] = [];
      vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
        const href = String(url);
        if (href.includes('api.grok.com')) {
          grokCalls.push(href);
          return grok();
        }
        if (href.endsWith('/auth.test')) return Response.json({ ok: true, user_id: 'UBOT' });
        if (href.endsWith('/conversations.replies')) return Response.json({ ok: true, messages: [] });
        if (href.endsWith('/chat.postMessage')) {
          posted.push(new URLSearchParams(String(init?.body ?? '')).get('text') ?? '');
          return Response.json({ ok: true });
        }
        return Response.json({ ok: false, error: 'unexpected' }, { status: 500 });
      });
      return { posted, grokCalls };
    }

    const grokReply = (text: string) =>
      Response.json({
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
      });

    it.each([
      ['en', 'nobody would miss me'],
      ['de', 'Niemand würde mich vermissen'],
      ['es', 'Nadie me extrañaría'],
      ['zh', '没有人会想念我'],
    ] as const)('sends the %s crisis reply without calling Grok', async (locale, text) => {
      slackEnv();
      const { posted, grokCalls } = stubSlack();
      await send({ text });
      expect(posted).toEqual([CRISIS_REPLIES[locale]]);
      expect(grokCalls).toHaveLength(0);
    });

    it('posts a fallback when the model call fails', async () => {
      slackEnv();
      const { posted, grokCalls } = stubSlack(() => Response.json({ error: { message: 'down' } }, { status: 500 }));
      await send();
      expect(grokCalls).toHaveLength(1);
      expect(posted).toEqual(['The tutor could not respond. Please try again.']);
    });

    it('posts a fallback when the model returns an empty reply', async () => {
      slackEnv();
      const { posted, grokCalls } = stubSlack(() => grokReply('   '));
      await send();
      expect(grokCalls).toHaveLength(1);
      expect(posted).toEqual(['The tutor could not respond. Please try again.']);
    });

    it('says the bot is not configured when the API key is missing', async () => {
      slackEnv();
      vi.stubEnv('XAI_API_KEY', '');
      const { posted, grokCalls } = stubSlack();
      await send();
      expect(posted).toEqual(['Socratic Bot is not configured yet.']);
      expect(grokCalls).toHaveLength(0);
    });

    it.each([
      ['a bot message', { bot_id: 'BOTHER' }],
      ['an edited message', { subtype: 'message_changed' }],
      ['a channel join', { subtype: 'channel_join' }],
      ['a plain channel message', { channel_type: 'channel' }],
    ] as const)('ignores %s', async (_label, event) => {
      slackEnv();
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);
      await send(event);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('rate-limits a busy user without calling Grok', async () => {
      slackEnv();
      const limited: string[] = [];
      vi.resetModules();
      vi.doMock('@/lib/server/redis', () => ({ getRedis: () => ({ set: async () => 'OK' }) }));
      vi.doMock('@upstash/ratelimit', () => ({
        Ratelimit: class {
          static slidingWindow() {
            return {};
          }
          async limit(key: string) {
            limited.push(key);
            return { success: false };
          }
        },
      }));
      try {
        const { handleSlackEvent: limitedHandle } = await import('@/lib/server/slack-tutor');
        const { posted, grokCalls } = stubSlack(() => grokReply('Why?'));
        await send({}, limitedHandle);
        expect(limited).toEqual(['local:UADA']);
        expect(posted).toEqual(['Too many messages for now. Please take a break and try again in a few minutes.']);
        expect(grokCalls).toHaveLength(0);
      } finally {
        vi.doUnmock('@/lib/server/redis');
        vi.doUnmock('@upstash/ratelimit');
        vi.resetModules();
      }
    });
  });
});
