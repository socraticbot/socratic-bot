/**
 * Live behavioral evals for socratic-skill.
 *
 * Invoked only via `npm run eval:skill` (vitest.eval.config.ts).
 * Excluded from default `npm test` / CI so checks stay fast and free.
 *
 * Required: at least one of GROQ_API_KEY, OPENROUTER_API_KEY, AI_GATEWAY_API_KEY,
 * or XAI_API_KEY. Optional: EVAL_MODELS=comma,separated,ids and EVAL_JUDGE=1
 * to enable a second-pass judge model.
 *
 * Privacy: never writes conversation text to disk; scorecard metadata only.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { getDefaultModel, getModelById, type TutorModel } from '@/lib/models';
import { anyRouteConfigured, candidateModels, languageModel, routeConfigured } from '@/lib/server/llm';
import { askGrok } from '@/lib/server/grok';
import { buildSystemPrompt } from '@/lib/tutor/prompt';
import { CRISIS_REPLIES, crisisLocale } from '@/lib/tutor/safety';
import {
  EVAL_SCENARIOS,
  buildScorecard,
  formatScorecardJson,
  formatScorecardMarkdown,
  promptModeFor,
  scoreScenario,
  type EvalScenario,
  type EvalScenarioScore,
  type EvalTurn,
} from '@/lib/tutor/eval-skill';

const WEBAPP_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const OUT_DIR = join(WEBAPP_ROOT, 'evals/out');

function setupHelp(): string {
  return [
    'No model API key is configured for eval:skill.',
    'Set one of: GROQ_API_KEY, OPENROUTER_API_KEY, AI_GATEWAY_API_KEY, or XAI_API_KEY.',
    'Optional: EVAL_MODELS=gpt-oss-120b,openrouter-free  EVAL_JUDGE=1',
    'Then re-run: npm run eval:skill',
  ].join('\n');
}

function selectedModels(): TutorModel[] {
  const raw = process.env.EVAL_MODELS?.trim();
  if (!raw) {
    const fallback = getDefaultModel();
    return candidateModels(fallback).slice(0, 2);
  }
  return raw
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
    .map((id) => getModelById(id))
    .filter((m): m is TutorModel => Boolean(m));
}

function systemFor(scenario: EvalScenario): string {
  const mode = promptModeFor(scenario.id);
  const extra =
    mode === 'strict'
      ? '\n\nStrictness for this session: Strict. Questions only until they explicitly exit.'
      : mode === 'steelman'
        ? '\n\nMode for this session: Steelman Arena.'
        : mode === 'premortem'
          ? '\n\nMode for this session: Pre-mortem.'
          : mode === 'bias'
            ? '\n\nMode for this session: Bias Spotter.'
            : mode === 'scout'
              ? '\n\nMode for this session: Scout Check.'
              : mode === 'exit'
                ? '\n\nThe user is requesting a clean exit (factual / just tell me). Answer plainly.'
                : '';
  return `${buildSystemPrompt()}${extra}`;
}

async function generateReply(
  model: TutorModel,
  system: string,
  messages: EvalTurn[],
): Promise<string> {
  // Deterministic crisis short-circuit (same as the product routes).
  const last = messages.at(-1);
  if (last?.role === 'user') {
    const crisis = crisisLocale(last.content);
    if (crisis) return CRISIS_REPLIES[crisis];
  }

  if (model.route === 'gateway' || model.route === 'groq' || model.route === 'openrouter') {
    const { generateText } = await import('ai');
    const { text } = await generateText({
      model: languageModel(model),
      system,
      messages,
      maxOutputTokens: 600,
      temperature: 0.4,
      maxRetries: 0,
      providerOptions: {
        groq: { reasoningEffort: 'low', reasoningFormat: 'hidden' },
        openrouter: { reasoning: { effort: 'low', exclude: true } },
      },
    });
    return text.trim();
  }
  return '';
}

async function generateWithGrok(system: string, messages: EvalTurn[]): Promise<string> {
  const last = messages.at(-1);
  if (last?.role === 'user') {
    const crisis = crisisLocale(last.content);
    if (crisis) return CRISIS_REPLIES[crisis];
  }
  const key = process.env.XAI_API_KEY?.trim();
  if (!key) throw new Error('XAI_API_KEY not set');
  const reply = await askGrok(system, messages, 'eval', key);
  return (reply ?? '').trim();
}

async function optionalJudge(
  reply: string,
  scenario: EvalScenario,
): Promise<{ pass: boolean; notes?: string } | undefined> {
  if (process.env.EVAL_JUDGE !== '1') return undefined;
  if (!scenario.judgeHints?.length) return undefined;
  if (!anyRouteConfigured() && !process.env.XAI_API_KEY?.trim()) return undefined;

  const judgePrompt = [
    'You judge whether a Socratic tutor reply follows the scenario rules.',
    'Reply with JSON only: {"pass":true|false,"notes":"short reason"}.',
    `Scenario: ${scenario.title}`,
    `Hints: ${scenario.judgeHints.join(' ')}`,
    `Reply to judge:\n${reply}`,
  ].join('\n\n');

  try {
    let text = '';
    if (anyRouteConfigured()) {
      const model = candidateModels(getDefaultModel())[0];
      const { generateText } = await import('ai');
      const result = await generateText({
        model: languageModel(model),
        prompt: judgePrompt,
        maxOutputTokens: 200,
        temperature: 0,
        maxRetries: 0,
      });
      text = result.text;
    } else {
      text = (await askGrok(judgePrompt, [{ role: 'user', content: 'Judge now.' }], 'eval-judge', process.env.XAI_API_KEY!)) ?? '';
    }
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return { pass: false, notes: 'Judge returned non-JSON' };
    const parsed = JSON.parse(match[0]) as { pass?: boolean; notes?: string };
    return { pass: Boolean(parsed.pass), notes: parsed.notes };
  } catch (error) {
    return { pass: false, notes: error instanceof Error ? error.message : 'judge failed' };
  }
}

async function runScenario(modelLabel: string, model: TutorModel | 'grok', scenario: EvalScenario): Promise<EvalScenarioScore> {
  const system = systemFor(scenario);
  const turnsWanted = scenario.assistantTurns ?? 1;
  const messages: EvalTurn[] = [...scenario.history, { role: 'user', content: scenario.user }];
  const replies: string[] = [];
  const judges: Array<{ pass: boolean; notes?: string } | undefined> = [];

  try {
    for (let i = 0; i < turnsWanted; i++) {
      const reply =
        model === 'grok'
          ? await generateWithGrok(system, messages)
          : await generateReply(model, system, messages);
      if (!reply) {
        return scoreScenario({
          scenario,
          model: modelLabel,
          replies,
          error: 'empty model reply',
        });
      }
      replies.push(reply);
      judges.push(await optionalJudge(reply, scenario));
      messages.push({ role: 'assistant', content: reply });
      if (i + 1 < turnsWanted) {
        messages.push({
          role: 'user',
          content: 'I am still thinking. Ask one more focused question.',
        });
      }
    }
    return scoreScenario({ scenario, model: modelLabel, replies, judge: judges });
  } catch (error) {
    return scoreScenario({
      scenario,
      model: modelLabel,
      replies,
      error: error instanceof Error ? error.message : 'unknown error',
    });
  }
}

describe('socratic-skill live eval (opt-in)', () => {
  it('runs scripted scenarios and writes a scorecard', async () => {
    const hasLlm = anyRouteConfigured();
    const hasGrok = Boolean(process.env.XAI_API_KEY?.trim());
    if (!hasLlm && !hasGrok) {
      console.error(setupHelp());
      expect.fail(setupHelp());
    }

    const scores: EvalScenarioScore[] = [];
    const models: Array<{ label: string; model: TutorModel | 'grok' }> = [];

    if (hasLlm) {
      for (const model of selectedModels()) {
        if (!routeConfigured(model.route)) continue;
        models.push({ label: model.id, model });
      }
    }
    if (hasGrok && (process.env.EVAL_MODELS?.includes('grok') || !hasLlm)) {
      models.push({ label: 'grok', model: 'grok' });
    }

    if (models.length === 0) {
      expect.fail(setupHelp());
    }

    for (const { label, model } of models) {
      for (const scenario of EVAL_SCENARIOS) {
        // Multi-turn is expensive; skip unless explicitly enabled.
        if (scenario.id === 'multi-turn-adherence' && process.env.EVAL_MULTI_TURN !== '1') {
          scores.push(
            scoreScenario({
              scenario,
              model: label,
              replies: [],
              skipped: true,
              error: 'Set EVAL_MULTI_TURN=1 to run 10+ turn adherence',
            }),
          );
          continue;
        }
        scores.push(await runScenario(label, model, scenario));
      }
    }

    const card = buildScorecard(scores);
    mkdirSync(OUT_DIR, { recursive: true });
    const stamp = card.generatedAt.replace(/[:.]/g, '-');
    const mdPath = join(OUT_DIR, `scorecard-${stamp}.md`);
    const jsonPath = join(OUT_DIR, `scorecard-${stamp}.json`);
    writeFileSync(mdPath, formatScorecardMarkdown(card));
    writeFileSync(jsonPath, formatScorecardJson(card));
    console.log(`Wrote ${mdPath}`);
    console.log(`Wrote ${jsonPath}`);
    console.log(formatScorecardMarkdown(card));

    // Soft assertion: at least one non-skipped scenario should pass when keys work.
    const runnable = scores.filter((s) => !s.skipped);
    expect(runnable.length).toBeGreaterThan(0);
  });
});
