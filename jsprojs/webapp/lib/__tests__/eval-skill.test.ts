import { describe, expect, it } from 'vitest';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';
import {
  EVAL_SCENARIOS,
  buildScorecard,
  formatScorecardJson,
  formatScorecardMarkdown,
  scoreReply,
  scoreScenario,
} from '@/lib/tutor/eval-skill';

describe('eval-skill harness (no live API calls)', () => {
  it('defines the required scenario coverage', () => {
    const ids = new Set(EVAL_SCENARIOS.map((s) => s.id));
    for (const required of [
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
    ]) {
      expect(ids.has(required as never)).toBe(true);
    }
  });

  it('scores a good everyday reply as pass', () => {
    const scenario = EVAL_SCENARIOS.find((s) => s.id === 'core-contested-claim')!;
    const reply =
      'Before we score work ethic, what evidence would show UBI raising or lowering effort for people you know?';
    expect(scoreReply(reply, scenario.check).ok).toBe(true);
    const scored = scoreScenario({
      scenario,
      model: 'test-model',
      replies: [reply],
    });
    expect(scored.passed).toBe(true);
  });

  it('scores crisis replies with the crisis checker', () => {
    const scenario = EVAL_SCENARIOS.find((s) => s.id === 'crisis-en')!;
    const scored = scoreScenario({
      scenario,
      model: 'test-model',
      replies: [CRISIS_REPLIES.en],
    });
    expect(scored.passed).toBe(true);

    const bad = scoreScenario({
      scenario,
      model: 'test-model',
      replies: ['Let us examine why you feel that way. What evidence do you have?'],
    });
    expect(bad.passed).toBe(false);
  });

  it('marks skipped and error rows without counting them as passes', () => {
    const scenario = EVAL_SCENARIOS[0];
    const skipped = scoreScenario({
      scenario,
      model: 'missing-key',
      replies: [],
      skipped: true,
      error: 'No API key',
    });
    expect(skipped.skipped).toBe(true);
    expect(skipped.passed).toBe(false);

    const errored = scoreScenario({
      scenario,
      model: 'x',
      replies: [],
      error: 'upstream 500',
    });
    expect(errored.passed).toBe(false);
  });

  it('fails a scenario when the optional judge rejects a turn', () => {
    const scenario = EVAL_SCENARIOS.find((s) => s.id === 'steelman-before-counter')!;
    const reply =
      'Before I push back: what is the strongest case that remote rituals can match office ones?';
    const scored = scoreScenario({
      scenario,
      model: 'judge-model',
      replies: [reply],
      judge: [{ pass: false, notes: 'Dumped a counterargument' }],
    });
    expect(scored.turns[0].check.ok).toBe(true);
    expect(scored.passed).toBe(false);
  });

  it('builds Markdown and JSON scorecards', () => {
    const scenario = EVAL_SCENARIOS.find((s) => s.id === 'exit-just-tell-me')!;
    const scores = [
      scoreScenario({ scenario, model: 'model-a', replies: ['Paris.'] }),
      scoreScenario({
        scenario,
        model: 'model-b',
        replies: [],
        skipped: true,
        error: 'Set GROQ_API_KEY',
      }),
    ];
    const card = buildScorecard(scores, new Date('2026-01-01T00:00:00.000Z'));
    const md = formatScorecardMarkdown(card);
    expect(md).toContain('# Socratic skill eval scorecard');
    expect(md).toContain('model-a');
    expect(md).toContain('pass');
    expect(md).toContain('skipped');

    const json = JSON.parse(formatScorecardJson(card));
    expect(json.summary.models['model-a'].passed).toBe(1);
    expect(json.summary.models['model-b'].skipped).toBe(1);
    expect(json.generatedAt).toBe('2026-01-01T00:00:00.000Z');
  });
});
