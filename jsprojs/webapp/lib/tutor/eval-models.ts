/**
 * Model selection and provider calls for the opt-in socratic-skill evals.
 * Reuses the webapp's provider keys and privacy settings.
 */
import { createGroq } from '@ai-sdk/groq';
import { createXai } from '@ai-sdk/xai';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText, type LanguageModel } from 'ai';
import { AVAILABLE_MODELS } from '@/lib/models';
import { grokModelId } from '@/lib/server/grok';
import type { EvalModel } from '@/lib/tutor/eval-skill';

type Env = Record<string, string | undefined>;
export type EvalProvider = 'groq' | 'openrouter' | 'gateway' | 'xai';

export const EVAL_KEYS: Record<EvalProvider, string> = {
  groq: 'GROQ_API_KEY',
  openrouter: 'OPENROUTER_API_KEY',
  gateway: 'AI_GATEWAY_API_KEY',
  xai: 'XAI_API_KEY',
};

export interface EvalModelSpec {
  id: string;
  provider: EvalProvider;
  upstreamId: string;
}

export class EvalSetupError extends Error {}

export const SETUP_HELP = `Set at least one provider key in the environment or jsprojs/webapp/.env.local:
  GROQ_API_KEY, OPENROUTER_API_KEY, AI_GATEWAY_API_KEY, or XAI_API_KEY

Choose models with EVAL_MODELS (comma-separated). Each entry is an app model id
(${AVAILABLE_MODELS.map((m) => m.id).join(', ')}), "grok", or provider:model-id
with provider one of groq, openrouter, gateway, xai.

Example:
  GROQ_API_KEY=... EVAL_MODELS=gpt-oss-120b npm run eval:skill

See jsprojs/webapp/evals/README.md.`;

const keyFor = (provider: EvalProvider, env: Env) => env[EVAL_KEYS[provider]]?.trim() || '';

export function resolveEvalModel(entry: string, env: Env): EvalModelSpec {
  const known = AVAILABLE_MODELS.find((m) => m.id === entry);
  let spec: EvalModelSpec;
  if (known) {
    const upstreamId = known.route === 'openrouter' ? env.OPENROUTER_MODEL?.trim() || known.upstreamId : known.upstreamId;
    spec = { id: known.id, provider: known.route, upstreamId };
  } else if (entry === 'grok') {
    spec = { id: 'grok', provider: 'xai', upstreamId: grokModelId(env) };
  } else {
    const colon = entry.indexOf(':');
    const provider = entry.slice(0, colon) as EvalProvider;
    const upstreamId = entry.slice(colon + 1).trim();
    if (colon === -1 || !(provider in EVAL_KEYS) || !upstreamId) {
      throw new EvalSetupError(`Unknown eval model "${entry}".\n\n${SETUP_HELP}`);
    }
    spec = { id: entry, provider, upstreamId };
  }
  if (!keyFor(spec.provider, env)) {
    throw new EvalSetupError(`${spec.id} needs ${EVAL_KEYS[spec.provider]}.\n\n${SETUP_HELP}`);
  }
  return spec;
}

/** EVAL_MODELS when set, otherwise one model per configured provider. */
export function selectEvalModels(env: Env): EvalModelSpec[] {
  const requested = (env.EVAL_MODELS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  if (requested.length) return [...new Set(requested)].map((entry) => resolveEvalModel(entry, env));

  const defaults: string[] = [];
  const seen = new Set<string>();
  for (const model of AVAILABLE_MODELS) {
    if (keyFor(model.route, env) && !seen.has(model.route)) {
      seen.add(model.route);
      defaults.push(model.id);
    }
  }
  if (keyFor('xai', env)) defaults.push('grok');
  if (!defaults.length) throw new EvalSetupError(`No model API key is configured.\n\n${SETUP_HELP}`);
  return defaults.map((entry) => resolveEvalModel(entry, env));
}

function languageModelFor(spec: EvalModelSpec, env: Env): LanguageModel {
  const apiKey = keyFor(spec.provider, env);
  switch (spec.provider) {
    case 'groq':
      return createGroq({ apiKey })(spec.upstreamId);
    case 'openrouter':
      return createOpenRouter({ apiKey })(spec.upstreamId, { provider: { data_collection: 'deny' } });
    case 'gateway':
      return spec.upstreamId;
    case 'xai':
      return createXai({ apiKey, baseURL: env.XAI_BASE_URL?.trim() || 'https://api.grok.com/v1' }).responses(
        spec.upstreamId,
      );
  }
}

export function createEvalModel(spec: EvalModelSpec, env: Env, temperature = 0.7): EvalModel {
  const model = languageModelFor(spec, env);
  return {
    id: spec.id,
    generate: async (system, messages) => {
      const { text } = await generateText({
        model,
        system,
        messages,
        maxOutputTokens: 1000,
        temperature,
        // Evals run many calls back to back; let the SDK wait out short rate limits.
        maxRetries: 3,
        timeout: 120_000,
        providerOptions: {
          ...(spec.upstreamId.includes('gpt-oss')
            ? {
                groq: { reasoningEffort: 'low', reasoningFormat: 'hidden' },
                openrouter: { reasoning: { effort: 'low', exclude: true } },
              }
            : {}),
          xai: { reasoningEffort: 'low', store: false },
        },
      });
      return text;
    },
  };
}
