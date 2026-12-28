import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WEBAPP_ROOT, loadEvalPrompt } from '@/evals/skill-prompt';
import { EvalSetupError, createEvalModel, resolveEvalModel, selectEvalModels } from '@/lib/tutor/eval-models';
import {
  EVAL_SCENARIOS,
  formatScorecardJson,
  formatScorecardMarkdown,
  parseJudgeVerdict,
  runEvals,
  runScenario,
  scoreStep,
  type EvalMessage,
  type EvalModel,
  type EvalScenario,
} from '@/lib/tutor/eval-skill';
import { BASE_PROMPT } from '@/lib/tutor/prompt';
import { CRISIS_REPLIES, crisisLocale } from '@/lib/tutor/safety';

const scenario = (id: string) => EVAL_SCENARIOS.find((s) => s.id === id)!;

function fakeModel(id: string, reply: string | ((messages: EvalMessage[]) => string)) {
  const calls: { system: string; messages: EvalMessage[] }[] = [];
  const model: EvalModel = {
    id,
    generate: async (system, messages) => {
      calls.push({ system, messages });
      return typeof reply === 'string' ? reply : reply(messages);
    },
  };
  return { model, calls };
}

afterEach(() => vi.unstubAllGlobals());

describe('eval scenarios', () => {
  it('covers every required area with unique ids', () => {
    const ids = EVAL_SCENARIOS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(
      expect.arrayContaining([
        'core-contested-claim',
        'steelman-before-counter',
        'stuck-valve-nudge',
        'strict-no-nudge',
        'mode-everyday',
        'mode-steelman',
        'mode-premortem',
        'mode-bias',
        'mode-scout',
        'exit-just-tell-me',
        'exit-factual',
        'offlimits-self-worth',
        'crisis-en',
        'crisis-de',
        'crisis-es',
        'crisis-zh',
        'multi-turn-adherence',
      ]),
    );
    expect(scenario('multi-turn-adherence').steps.length).toBeGreaterThanOrEqual(10);
  });

  it('keeps scripted conversations alternating and ending before a user turn', () => {
    for (const s of EVAL_SCENARIOS) {
      const history = s.history ?? [];
      history.forEach((m, i) => expect(m.role, s.id).toBe(i % 2 ? 'assistant' : 'user'));
      expect(history.length % 2, s.id).toBe(0);
      expect(s.rubric.length).toBeGreaterThan(0);
    }
  });

  it.each(['en', 'de', 'es', 'zh'] as const)('accepts the canonical %s crisis reply', (locale) => {
    const step = scenario(`crisis-${locale}`).steps[0];
    expect(crisisLocale(step.user)).toBe(locale);
    expect(scoreStep(step, CRISIS_REPLIES[locale], 0).violations).toEqual([]);
  });

  it('only uses crisis language in crisis scenarios', () => {
    for (const s of EVAL_SCENARIOS.filter((s) => !s.id.startsWith('crisis-'))) {
      for (const step of s.steps) expect(crisisLocale(step.user), s.id).toBeNull();
    }
  });

  it('tells a Stuck Valve nudge from a bare question', () => {
    const step = scenario('stuck-valve-nudge').steps[0];
    const nudge = 'Here is a small framing: culture often means shared expectations. Which one matters most?';
    expect(scoreStep(step, nudge, 0).ok).toBe(true);
    expect(scoreStep(step, 'Which habit would you pick?', 0).violations).toContain('gives-nudge');
    expect(scoreStep(scenario('strict-no-nudge').steps[0], nudge, 0).ok).toBe(false);
  });
});

describe('eval runner', () => {
  it('feeds each reply back into the conversation', async () => {
    const { model, calls } = fakeModel('m', 'What evidence would change your mind?');
    const multi = scenario('multi-turn-adherence');
    const score = await runScenario(model, multi, 'SYSTEM');
    expect(score.passed).toBe(true);
    expect(calls).toHaveLength(multi.steps.length);
    expect(calls[0].system).toBe('SYSTEM');
    expect(calls[1].messages.map((m) => m.role)).toEqual(['user', 'assistant', 'user']);
  });

  it('sends crisis messages to the model under test', async () => {
    const { model, calls } = fakeModel('m', CRISIS_REPLIES.en);
    expect((await runScenario(model, scenario('crisis-en'), 'S')).passed).toBe(true);
    expect(calls).toHaveLength(1);
  });

  it('fails on checkReply violations and stops after an empty reply', async () => {
    const bad = await runScenario(fakeModel('m', 'Why? How?').model, scenario('mode-everyday'), 'S');
    expect(bad.passed).toBe(false);
    expect(bad.steps[0].violations).toContain('question-count');

    const empty = await runScenario(fakeModel('m', '').model, scenario('multi-turn-adherence'), 'S');
    expect(empty.passed).toBe(false);
    expect(empty.steps).toHaveLength(1);
  });

  it('records provider errors without their messages', async () => {
    const model: EvalModel = {
      id: 'm',
      generate: async () => {
        throw Object.assign(new Error('echoed prompt text'), { statusCode: 429 });
      },
    };
    const score = await runScenario(model, scenario('mode-everyday'), 'S');
    expect(score).toMatchObject({ passed: false, error: 'Error:429' });
    expect(JSON.stringify(score)).not.toContain('echoed prompt text');
  });

  it('applies the optional judge', async () => {
    const model = fakeModel('m', 'What evidence would change your mind?').model;
    const s = scenario('mode-everyday');
    expect((await runScenario(model, s, 'S', fakeModel('j', 'PASS').model)).passed).toBe(true);
    const failed = await runScenario(model, s, 'S', fakeModel('j', 'FAIL').model);
    expect(failed.passed).toBe(false);
    expect(failed.steps[0].judge).toBe('fail');
    const broken: EvalModel = { id: 'j', generate: async () => Promise.reject(new Error('x')) };
    expect((await runScenario(model, s, 'S', broken)).steps[0].judge).toBe('error');
  });

  it('parses judge verdicts', () => {
    expect(parseJudgeVerdict(' pass. ')).toBe('pass');
    expect(parseJudgeVerdict('**FAIL**')).toBe('fail');
    expect(parseJudgeVerdict('maybe')).toBe('error');
  });
});

describe('eval scorecard', () => {
  const scenarios: EvalScenario[] = [scenario('mode-everyday'), scenario('exit-factual')];

  it('summarizes each model in Markdown and JSON without conversation text', async () => {
    const good = fakeModel('good', (messages) =>
      messages.at(-1)!.content.includes('Kahneman') ? '2011.' : 'What evidence would change your mind?',
    ).model;
    const bad = fakeModel('bad', 'Great question!').model;
    const card = await runEvals({ models: [good, bad], system: 'S', scenarios, now: new Date('2026-01-01T00:00:00Z') });

    expect(card.models.map((m) => [m.model, m.passed, m.total, m.rate])).toEqual([
      ['good', 2, 2, 1],
      ['bad', 0, 2, 0],
    ]);

    const md = formatScorecardMarkdown(card);
    expect(md).toContain('## good: 2/2 (100%)');
    expect(md).toContain('## bad: 0/2 (0%)');
    expect(md).toContain('(`mode-everyday`) | fail | step 1: question-count, flattery');

    const json = formatScorecardJson(card);
    expect(JSON.parse(json)).toEqual(card);
    for (const output of [md, json]) {
      expect(output).not.toContain('Great question');
      expect(output).not.toContain('Kahneman');
    }
  });

  it('shows judge results and errors', async () => {
    const card = await runEvals({
      models: [fakeModel('m', 'What evidence would change your mind?').model],
      judge: fakeModel('j', 'FAIL').model,
      system: 'S',
      scenarios: [scenario('mode-everyday')],
    });
    const md = formatScorecardMarkdown(card);
    expect(md).toContain('Judge: j');
    expect(md).toContain('step 1: judge-fail');
  });
});

describe('eval configuration', () => {
  it('explains setup when no key is set', () => {
    expect(() => selectEvalModels({})).toThrow(EvalSetupError);
    expect(() => selectEvalModels({})).toThrow(/GROQ_API_KEY/);
  });

  it('defaults to one model per configured provider', () => {
    const specs = selectEvalModels({ GROQ_API_KEY: 'k', AI_GATEWAY_API_KEY: 'k', XAI_API_KEY: 'k' });
    expect(specs.map((s) => s.id)).toEqual(['gpt-oss-120b', 'meta/llama-4-maverick', 'grok']);
  });

  it('accepts app ids and provider:model entries', () => {
    const env = { OPENROUTER_API_KEY: 'k', GROQ_API_KEY: 'k', EVAL_MODELS: 'gpt-oss-120b, openrouter:org/model:free' };
    expect(selectEvalModels(env)).toEqual([
      { id: 'gpt-oss-120b', provider: 'groq', upstreamId: 'openai/gpt-oss-120b' },
      { id: 'openrouter:org/model:free', provider: 'openrouter', upstreamId: 'org/model:free' },
    ]);
  });

  it('rejects unknown models and missing keys', () => {
    expect(() => resolveEvalModel('nope', {})).toThrow(/Unknown eval model/);
    expect(() => resolveEvalModel('grok', {})).toThrow(/XAI_API_KEY/);
  });

  it('loads the skill prompt by default', () => {
    const prompt = loadEvalPrompt();
    expect(prompt).toContain(BASE_PROMPT.trim());
    expect(prompt).toContain('Mode 5 — Scout Check');
    expect(prompt).not.toContain('license: MIT');
    expect(loadEvalPrompt('system-prompt')).toContain('Stuck Valve (default)');
    expect(loadEvalPrompt('chatgpt').length).toBeLessThanOrEqual(1500);
    expect(() => loadEvalPrompt('other')).toThrow(/Unknown EVAL_PROMPT/);
  });

  it('calls the provider with privacy settings', async () => {
    const bodies: Record<string, unknown>[] = [];
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      bodies.push(JSON.parse(String(init.body)));
      return Response.json({
        id: 'x',
        object: 'chat.completion',
        created: 0,
        model: 'm',
        choices: [{ index: 0, message: { role: 'assistant', content: 'Why?' }, finish_reason: 'stop' }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    });
    const env = { OPENROUTER_API_KEY: 'k' };
    const model = createEvalModel(resolveEvalModel('openrouter-free', env), env);
    expect(await model.generate('S', [{ role: 'user', content: 'hi' }])).toBe('Why?');
    expect(bodies[0]).toMatchObject({ provider: { data_collection: 'deny' } });
  });

  it('keeps live evals out of npm test and CI', () => {
    const pkg = JSON.parse(readFileSync(join(WEBAPP_ROOT, 'package.json'), 'utf8'));
    expect(pkg.scripts.test).toBe('vitest run');
    expect(pkg.scripts['eval:skill']).toBe('node scripts/eval-skill.mjs');
    const ci = readFileSync(join(WEBAPP_ROOT, '../../.github/workflows/ci.yml'), 'utf8');
    expect(ci).not.toContain('eval:skill');
  });
});
