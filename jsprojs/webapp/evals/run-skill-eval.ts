/**
 * Entry point for `npm run eval:skill`. Opt-in: never part of `npm test` or CI.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createEvalModel, resolveEvalModel, selectEvalModels } from '@/lib/tutor/eval-models';
import { EVAL_SCENARIOS, formatScorecardJson, formatScorecardMarkdown, runEvals } from '@/lib/tutor/eval-skill';
import { WEBAPP_ROOT, loadEvalPrompt } from './skill-prompt';

export async function main(): Promise<number> {
  const envFile = join(WEBAPP_ROOT, '.env.local');
  if (existsSync(envFile)) process.loadEnvFile(envFile);
  const env = process.env;

  let specs;
  let judgeSpec;
  let system;
  try {
    specs = selectEvalModels(env);
    const judge = env.EVAL_JUDGE?.trim();
    if (judge && judge !== '0') judgeSpec = judge === '1' ? specs[0] : resolveEvalModel(judge, env);
    system = loadEvalPrompt(env.EVAL_PROMPT?.trim() || 'skill');
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    return 2;
  }

  const only = (env.EVAL_SCENARIOS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const unknown = only.filter((id) => !EVAL_SCENARIOS.some((s) => s.id === id));
  if (unknown.length) {
    console.error(`Unknown scenario(s): ${unknown.join(', ')}\nAvailable: ${EVAL_SCENARIOS.map((s) => s.id).join(', ')}`);
    return 2;
  }
  const scenarios = only.length ? EVAL_SCENARIOS.filter((s) => only.includes(s.id)) : EVAL_SCENARIOS;

  console.log(`Running ${scenarios.length} scenario(s) on ${specs.map((s) => s.id).join(', ')}`);
  const card = await runEvals({
    models: specs.map((spec) => createEvalModel(spec, env)),
    judge: judgeSpec && createEvalModel(judgeSpec, env, 0),
    system,
    scenarios,
    onScenario: (s) => console.log(`  ${s.passed ? 'pass' : 'FAIL'}  ${s.model}  ${s.id}`),
  });

  const outDir = join(WEBAPP_ROOT, 'evals/out');
  mkdirSync(outDir, { recursive: true });
  const stamp = card.generatedAt.replace(/[:.]/g, '-');
  const markdown = formatScorecardMarkdown(card);
  writeFileSync(join(outDir, `scorecard-${stamp}.md`), markdown);
  writeFileSync(join(outDir, `scorecard-${stamp}.json`), formatScorecardJson(card));
  console.log(`\n${markdown}`);
  console.log(`Scorecard written to evals/out/scorecard-${stamp}.{md,json}`);

  const minRate = Number(env.EVAL_MIN_RATE ?? 0);
  return card.models.some((m) => m.rate < minRate) ? 1 : 0;
}
