/**
 * Available models for the Socratic Tutor.
 *
 * Every model is open-weight and reachable on a free tier. Each model has a
 * route: the API that serves it. The server tries the chosen model first, then
 * the others in this order, and skips a route whose API key is not set
 * (see lib/server/llm.ts).
 *
 * - groq: Groq free plan (GROQ_API_KEY). Groq says it does not retain or
 *   train on API inputs by default.
 * - openrouter: OpenRouter ":free" models (OPENROUTER_API_KEY). Every request
 *   sets data_collection "deny", so OpenRouter routes only to providers that
 *   do not store or train on prompts.
 * - gateway: Vercel AI Gateway (AI_GATEWAY_API_KEY), last fallback. Each id
 *   must have `no_training: "all"` in the catalog (`npm run check:models`)
 *   and must be on the AI Gateway free tier ($5 credit every 30 days).
 *
 * This file is shared with the client. Keep keys and SDK code out of it.
 * The server only accepts ids from this list.
 */

export type ModelRoute = 'groq' | 'openrouter' | 'gateway';

export interface TutorModel {
  id: string; // Stable id the client sends (e.g., 'gpt-oss-120b')
  name: string; // Display name
  provider: string; // Who made the model (display only)
  route: ModelRoute; // Which API serves it
  upstreamId: string; // Model id on that API
  description?: string; // Optional description
  avatar: string; // Avatar image path (e.g., '/sochat1.png')
  referenceUrl?: string; // Reference article/documentation URL
}

export const AVAILABLE_MODELS: TutorModel[] = [
  {
    id: 'gpt-oss-120b',
    name: 'GPT-OSS 120B',
    provider: 'OpenAI (open-weight)',
    route: 'groq',
    upstreamId: 'openai/gpt-oss-120b',
    description: 'Open-weight model, served free by Groq',
    avatar: '/sochat5.png',
    referenceUrl: 'https://openai.com/index/introducing-gpt-oss/',
  },
  {
    id: 'openrouter-free',
    name: 'Open model (free)',
    provider: 'OpenRouter',
    route: 'openrouter',
    // OPENROUTER_MODEL overrides this on the server (see lib/server/llm.ts).
    upstreamId: 'openai/gpt-oss-120b:free',
    description: 'Free open-weight model via OpenRouter',
    avatar: '/sochat3.png',
    referenceUrl: 'https://openrouter.ai/models?q=free',
  },
  {
    id: 'meta/llama-4-maverick',
    name: 'Llama 4 Maverick',
    provider: 'Meta',
    route: 'gateway',
    upstreamId: 'meta/llama-4-maverick',
    description: 'Open-weight model from Meta',
    avatar: '/sochat1.png',
    referenceUrl: 'https://www.llama.com/',
  },
  {
    id: 'mistral/mistral-large-3',
    name: 'Mistral Large 3',
    provider: 'Mistral',
    route: 'gateway',
    upstreamId: 'mistral/mistral-large-3',
    description: 'Open-weight model from Mistral',
    avatar: '/sochat2.png',
    referenceUrl: 'https://mistral.ai/',
  },
];

// Groq is first: the AI Gateway free tier is only $5 of credit every 30 days.
export const DEFAULT_MODEL = AVAILABLE_MODELS[0];

/**
 * Get model by ID
 */
export function getModelById(id: string): TutorModel | undefined {
  return AVAILABLE_MODELS.find((m) => m.id === id);
}

/**
 * Get default model
 */
export function getDefaultModel(): TutorModel {
  return DEFAULT_MODEL;
}
