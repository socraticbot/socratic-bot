import { createGroq } from '@ai-sdk/groq';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import type { LanguageModel } from 'ai';
import { AVAILABLE_MODELS, type ModelRoute, type TutorModel } from '@/lib/models';

const KEY_FOR_ROUTE: Record<ModelRoute, string> = {
  groq: 'GROQ_API_KEY',
  openrouter: 'OPENROUTER_API_KEY',
  gateway: 'AI_GATEWAY_API_KEY',
};

/** True if the API key for this route is set. */
export function routeConfigured(route: ModelRoute, env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env[KEY_FOR_ROUTE[route]]);
}

/** True if at least one route has a key. */
export function anyRouteConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return (Object.keys(KEY_FOR_ROUTE) as ModelRoute[]).some((r) => routeConfigured(r, env));
}

/** The chosen model first, then the rest of the allowlist, skipping routes without a key. */
export function candidateModels(chosen: TutorModel, env: NodeJS.ProcessEnv = process.env): TutorModel[] {
  return [chosen, ...AVAILABLE_MODELS.filter((m) => m.id !== chosen.id)].filter((m) =>
    routeConfigured(m.route, env)
  );
}

let groq: ReturnType<typeof createGroq> | undefined;
let openrouter: ReturnType<typeof createOpenRouter> | undefined;

/** The AI SDK model for a tutor model. Call only for a configured route. */
export function languageModel(model: TutorModel): LanguageModel {
  switch (model.route) {
    case 'groq':
      groq ??= createGroq({ apiKey: process.env.GROQ_API_KEY });
      return groq(model.upstreamId);
    case 'openrouter':
      openrouter ??= createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY });
      return openrouter(process.env.OPENROUTER_MODEL || model.upstreamId, {
        // Only providers that do not store or train on prompts (CONTRIBUTING.md).
        provider: { data_collection: 'deny' },
      });
    case 'gateway':
      // A plain string id routes through Vercel AI Gateway.
      return model.upstreamId;
  }
}
