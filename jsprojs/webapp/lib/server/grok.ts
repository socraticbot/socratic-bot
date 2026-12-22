import { createXai } from '@ai-sdk/xai';
import { generateText } from 'ai';
import type { ChatMessage } from '@/lib/tutor/request';

/** Slack tutor model. Public chat never reads this. */
export const DEFAULT_GROK_MODEL = 'grok-4.7';

const MAX_OUTPUT_TOKENS = 600;

export function grokConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(env.XAI_API_KEY?.trim());
}

export function grokModelId(env: Record<string, string | undefined> = process.env): string {
  return env.SLACK_GROK_MODEL?.trim() || DEFAULT_GROK_MODEL;
}

function xai(apiKey: string) {
  return createXai({
    apiKey,
    // Current Grok API host. api.x.ai still works if XAI_BASE_URL is set to it.
    baseURL: process.env.XAI_BASE_URL?.trim() || 'https://api.grok.com/v1',
  });
}

/**
 * One Grok reply for the Slack tutor.
 * The caller supplies the API key, so each Slack workspace pays for its own use.
 * store: false asks the API not to keep the prompt for later retrieval.
 */
export async function askGrok(
  system: string,
  messages: ChatMessage[],
  safetyIdentifier: string,
  apiKey: string
): Promise<string> {
  const { text } = await generateText({
    // Responses API, so store: false is honored. The default xai() call uses chat completions.
    model: xai(apiKey).responses(grokModelId()),
    system,
    messages,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    temperature: 0.7,
    maxRetries: 0,
    providerOptions: {
      xai: {
        reasoningEffort: 'low',
        store: false,
        safetyIdentifier,
      },
    },
  });
  return text.trim();
}
