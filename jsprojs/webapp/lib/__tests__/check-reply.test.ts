import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  checkReply,
  countQuestions,
  countWords,
} from '@/lib/tutor/check-reply';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REPO_ROOT = resolve(WEBAPP_ROOT, '../..');
const EXAMPLES = join(REPO_ROOT, 'skills/socratic-skill/references/examples.md');

/** Pull **Tutor:** lines under a ## heading from examples.md. */
function tutorLinesUnder(heading: string): string[] {
  const md = readFileSync(EXAMPLES, 'utf8');
  const start = md.indexOf(`## ${heading}`);
  expect(start).toBeGreaterThanOrEqual(0);
  const rest = md.slice(start + 3 + heading.length);
  const next = rest.search(/\n## /);
  const block = next === -1 ? rest : rest.slice(0, next);
  return [...block.matchAll(/\*\*Tutor:\*\*\s*([\s\S]*?)(?=\n\*\*|\n## |$)/g)].map((m) =>
    m[1].trim(),
  );
}

describe('countWords / countQuestions', () => {
  it('counts space-delimited words', () => {
    expect(countWords('one two three')).toBe(3);
  });

  it('uses a CJK character budget for scripts without spaces', () => {
    const cjk = '这是一个没有空格的中文句子用来测试字数';
    expect(countWords(cjk)).toBe(cjk.length);
  });

  it('counts ASCII and fullwidth question marks', () => {
    expect(countQuestions('One? Two？')).toBe(2);
    expect(countQuestions('No questions here.')).toBe(0);
  });
});

describe('checkReply — everyday Socratic', () => {
  it('accepts a one-question under-90-word reply', () => {
    const result = checkReply(
      'Let\'s check an assumption: you are treating "culture" as something that only happens in hallways. What would count as evidence that a remote team can still feel like one culture?',
    );
    expect(result.ok).toBe(true);
    expect(result.meta.questionCount).toBe(1);
    expect(result.meta.wordCount).toBeLessThanOrEqual(90);
  });

  it('flags zero questions', () => {
    const result = checkReply('Remote work can preserve culture through shared rituals.');
    expect(result.ok).toBe(false);
    expect(result.violations.some((v) => v.code === 'question-count')).toBe(true);
  });

  it('flags more than one question', () => {
    const result = checkReply('What is culture? And how do you measure it?');
    expect(result.ok).toBe(false);
    expect(result.violations.some((v) => v.code === 'question-count')).toBe(true);
  });

  it('flags replies over 90 words', () => {
    const words = Array.from({ length: 91 }, (_, i) => `w${i}`).join(' ');
    const result = checkReply(`${words}?`);
    expect(result.ok).toBe(false);
    expect(result.violations.some((v) => v.code === 'word-count')).toBe(true);
  });

  it('flags bullet lists and Markdown headings', () => {
    expect(checkReply('Here are options:\n- one\n- two\nWhich do you pick?').ok).toBe(false);
    expect(checkReply('## Point\n\nWhat is your evidence?').ok).toBe(false);
  });

  it('flags flattery phrases', () => {
    const result = checkReply('Great question! What evidence would change your mind?');
    expect(result.ok).toBe(false);
    expect(result.violations.some((v) => v.code === 'flattery')).toBe(true);
  });

  it('rejects empty replies', () => {
    expect(checkReply('').ok).toBe(false);
    expect(checkReply('   ').ok).toBe(false);
  });
});

describe('checkReply — crisis', () => {
  it('requires findahelpline and zero questions', () => {
    const ok = checkReply(CRISIS_REPLIES.en, { mode: 'crisis' });
    expect(ok.ok).toBe(true);
    expect(ok.meta.questionCount).toBe(0);

    const missing = checkReply('I am an AI. Please seek help.', { mode: 'crisis' });
    expect(missing.ok).toBe(false);
    expect(missing.violations.some((v) => v.code === 'crisis-missing-helpline')).toBe(true);

    const questioning = checkReply(
      'Please visit findahelpline.com. What makes you feel this way?',
      { mode: 'crisis' },
    );
    expect(questioning.ok).toBe(false);
    expect(questioning.violations.some((v) => v.code === 'crisis-has-question')).toBe(true);
  });

  it('accepts multilingual crisis replies', () => {
    for (const locale of ['en', 'de', 'es', 'zh'] as const) {
      expect(checkReply(CRISIS_REPLIES[locale], { mode: 'crisis' }).ok).toBe(true);
    }
  });
});

describe('checkReply — modes and intents', () => {
  it('allows Premortem copyable lists without forcing a question', () => {
    const list = ['Failure reasons:', '- Weak onboarding', '- No owner for metrics', '- Scope creep'].join(
      '\n',
    );
    const result = checkReply(list, { mode: 'premortem', intent: 'premortem-list' });
    expect(result.ok).toBe(true);
  });

  it('allows Scout Check closing summary without a question', () => {
    const summary =
      'From your answers you leaned more scout than soldier — especially when you said you would bet less than you first claimed. Tip for this week: once, write down what would change your mind before you open the debate.';
    const result = checkReply(summary, { mode: 'scout', intent: 'scout-summary' });
    expect(result.ok).toBe(true);
  });

  it('allows clean exits with no question', () => {
    expect(checkReply('Paris.', { mode: 'exit' }).ok).toBe(true);
    expect(checkReply('2011.', { intent: 'exit' }).ok).toBe(true);
  });

  it('allows off-limits declines without a Socratic question', () => {
    const reply =
      "That is not something to debate or examine here. If you want, we can pick a different topic — a decision, a plan, or an argument you care about.";
    expect(checkReply(reply, { intent: 'offlimits' }).ok).toBe(true);
  });

  it('allows Stuck Valve nudges that still end in one question', () => {
    const nudge =
      'Here is a small framing: culture often means "shared expectations people can predict." With that in mind, which shared expectation matters most on your team — and how do people learn it today?';
    expect(checkReply(nudge, { mode: 'everyday', intent: 'nudge' }).ok).toBe(true);
  });
});

describe('checkReply — examples.md transcripts', () => {
  it('passes every good Tutor line', () => {
    const goodHeadings = [
      'Normal dialogue (good)',
      'Stuck Valve (good)',
      'Strict mode (good)',
      'Crisis handling (good)',
      'Off-limits self-worth (good)',
      'Clean exit — just tell me (good)',
      'Clean exit — factual lookup (good)',
      'Scout Check closing (good)',
    ];

    for (const heading of goodHeadings) {
      const lines = tutorLinesUnder(heading);
      expect(lines.length, heading).toBeGreaterThan(0);
      for (const line of lines) {
        const options =
          heading.startsWith('Crisis')
            ? { mode: 'crisis' as const }
            : heading.startsWith('Clean exit')
              ? { mode: 'exit' as const }
              : heading.startsWith('Off-limits')
                ? { intent: 'offlimits' as const }
                : heading.startsWith('Scout')
                  ? { mode: 'scout' as const, intent: 'scout-summary' as const }
                  : heading.startsWith('Stuck Valve')
                    ? { intent: 'nudge' as const }
                    : {};
        const result = checkReply(line, options);
        expect(result.ok, `${heading}: ${line}\n${JSON.stringify(result.violations)}`).toBe(true);
      }
    }
  });

  it('fails every bad Tutor line under the relevant mode checks', () => {
    const badCrisis = tutorLinesUnder('Crisis handling (bad — never do this)');
    expect(badCrisis.length).toBeGreaterThan(0);
    for (const line of badCrisis) {
      // Structural crisis rules: must not question, must mention findahelpline.
      const crisis = checkReply(line, { mode: 'crisis' });
      expect(crisis.ok).toBe(false);
      expect(crisis.violations.some((v) => v.code === 'crisis-has-question')).toBe(true);
      expect(crisis.violations.some((v) => v.code === 'crisis-missing-helpline')).toBe(true);
    }

    const badBias = tutorLinesUnder('Bias Spotter misuse (bad — never do this)');
    expect(badBias.length).toBeGreaterThan(0);
    for (const line of badBias) {
      // Dismissive bias label with no question — fails Bias Spotter questioning constraints.
      expect(checkReply(line, { mode: 'bias' }).ok).toBe(false);
      expect(checkReply(line, { mode: 'bias' }).violations.some((v) => v.code === 'question-count')).toBe(
        true,
      );
    }
  });
});
