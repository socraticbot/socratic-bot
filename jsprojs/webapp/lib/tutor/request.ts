import { z } from 'zod';
import { LOCALES } from '@/lib/i18n/locales';

/** Most messages the model sees. Older ones are dropped, not rejected. */
export const MAX_MESSAGES = 20;
/** Most messages a request may carry at all (stops oversized bodies). */
export const MAX_INCOMING_MESSAGES = 200;
export const MAX_MESSAGE_CHARS = 4000;
/** Most characters the model sees. Older messages are dropped to fit. */
export const MAX_TOTAL_CHARS = 20000;

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
});

const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(MAX_INCOMING_MESSAGES),
  modelId: z.string().optional(),
  biasSlug: z.string().max(64).optional(),
  locale: z.enum(LOCALES).optional(),
});

export type ChatMessage = z.infer<typeof messageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;

export type ParseResult =
  | { ok: true; data: ChatRequest }
  | { ok: false; error: string };

export function parseChatRequest(body: unknown): ParseResult {
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, error: 'Invalid request' };
  }
  const { messages } = parsed.data;
  if (messages[messages.length - 1].role !== 'user') {
    return { ok: false, error: 'Last message must be from the user' };
  }
  return { ok: true, data: { ...parsed.data, messages: trimHistory(messages) } };
}

/**
 * Keeps the newest part of a conversation: at most MAX_MESSAGES messages and
 * MAX_TOTAL_CHARS characters, starting with a user message. The client sends
 * the whole history, so without this a conversation stopped after 10 turns.
 * The last message is always kept.
 */
export function trimHistory(messages: ChatMessage[]): ChatMessage[] {
  let kept = messages.slice(-MAX_MESSAGES);
  let total = kept.reduce((sum, m) => sum + m.content.length, 0);
  while (kept.length > 1 && total > MAX_TOTAL_CHARS) {
    total -= kept[0].content.length;
    kept = kept.slice(1);
  }
  const firstUser = kept.findIndex((m) => m.role === 'user');
  return kept.slice(firstUser);
}
