import { describe, expect, it } from 'vitest';
import { AVAILABLE_MODELS, getDefaultModel } from '@/lib/models';
import { anyRouteConfigured, candidateModels } from '@/lib/server/llm';

const env = (keys: Record<string, string>) => keys as unknown as NodeJS.ProcessEnv;

describe('model routing', () => {
  it('defaults to a free route, not the AI Gateway', () => {
    expect(getDefaultModel().route).toBe('groq');
  });

  it('tries the chosen model first, then the others', () => {
    const all = env({ GROQ_API_KEY: 'x', OPENROUTER_API_KEY: 'x', AI_GATEWAY_API_KEY: 'x' });
    const chosen = AVAILABLE_MODELS[1];
    const list = candidateModels(chosen, all);
    expect(list[0]).toBe(chosen);
    expect(list).toHaveLength(AVAILABLE_MODELS.length);
  });

  it('skips routes without an API key', () => {
    const list = candidateModels(getDefaultModel(), env({ OPENROUTER_API_KEY: 'x' }));
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((m) => m.route === 'openrouter')).toBe(true);
  });

  it('knows when no key is set', () => {
    expect(anyRouteConfigured(env({}))).toBe(false);
    expect(anyRouteConfigured(env({ GROQ_API_KEY: 'x' }))).toBe(true);
  });
});
