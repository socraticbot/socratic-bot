import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  MAX_WORDS,
  REPLY_MODES,
  checkReply,
  countQuestions,
  countWords,
  type CheckReplyCode,
  type CheckReplyOptions,
} from '@/lib/tutor/check-reply';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const EXAMPLES = join(REPO_ROOT, 'skills/socratic-skill/references/examples.md');

const codes = (reply: string, options?: CheckReplyOptions): CheckReplyCode[] =>
  checkReply(reply, options).violations.map((v) => v.code);

const words = (n: number) => Array.from({ length: n }, (_, i) => `w${i}`).join(' ');

afterEach(() => vi.restoreAllMocks());

describe('countWords', () => {
  it('counts spaced words and ignores bare punctuation', () => {
    expect(countWords('one two — three')).toBe(3);
    expect(countWords('   ')).toBe(0);
  });

  it('counts unspaced scripts at two characters per word', () => {
    expect(countWords('这是一个')).toBe(2);
    expect(countWords('これはテスト')).toBe(3);
    expect(countWords('ภาษาไทย')).toBe(4);
  });

  it('handles mixed scripts', () => {
    expect(countWords('AI 学习助手')).toBe(3);
  });
});

describe('countQuestions', () => {
  it('counts ASCII, fullwidth, and Arabic question marks', () => {
    expect(countQuestions('One? Two？ Three؟')).toBe(3);
  });

  it('counts a run of marks once and ignores URLs', () => {
    expect(countQuestions('Really??')).toBe(1);
    expect(countQuestions('See https://example.com/?a=1 for details.')).toBe(0);
  });
});

describe('checkReply: Socratic questioning', () => {
  it('accepts a short reply with one question', () => {
    const result = checkReply("Let's check an assumption: what would count as evidence against this?");
    expect(result.ok).toBe(true);
    expect(result.meta).toMatchObject({ mode: 'everyday', intent: 'questioning', strictness: 'stuck-valve', questionCount: 1 });
  });

  it('flags zero or several questions', () => {
    expect(codes('Remote work can preserve culture.')).toContain('question-count');
    expect(codes('What is culture? How do you measure it?')).toContain('question-count');
  });

  it('allows 90 words and flags 91', () => {
    expect(codes(`${words(MAX_WORDS)}?`)).toEqual([]);
    expect(codes(`${words(MAX_WORDS + 1)}?`)).toContain('word-count');
  });

  it('applies the same limit to Chinese', () => {
    expect(codes(`${'字'.repeat(180)}？`)).toEqual([]);
    expect(codes(`${'字'.repeat(181)}？`)).toContain('word-count');
  });

  it.each(['- one', '* one', '+ one', '• one', '1. one', '2) one'])('flags the list marker in "%s"', (item) => {
    expect(codes(`Options:\n${item}\nWhich do you pick?`)).toContain('bullet-list');
  });

  it('does not treat dashes or bold text inside sentences as lists', () => {
    expect(codes('You said 2011. Was that — roughly — the **first** edition?')).toEqual([]);
  });

  it('flags Markdown headings', () => {
    expect(codes('## Point\nWhat is your evidence?')).toContain('heading');
    expect(codes('Point\n---\nWhat is your evidence?')).toContain('heading');
  });

  it.each([
    'Great question!',
    'Exactly!',
    'Brilliant point.',
    "You're absolutely right.",
    'You’re absolutely right.',
    'What an insightful observation.',
    'Gute Frage.',
    '¡Excelente pregunta!',
    '好问题。',
  ])('flags flattery: %s', (phrase) => {
    expect(codes(`${phrase} What evidence would change your mind?`)).toContain('flattery');
  });

  it('allows praise of specific reasoning', () => {
    expect(codes('You separated the cost from the benefit there. Which cost is hardest to measure?')).toEqual([]);
  });

  it('rejects empty replies', () => {
    expect(codes('')).toEqual(['empty']);
    expect(codes('  \n ')).toEqual(['empty']);
  });

  it('is deterministic, silent, and does not echo the reply', () => {
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((m) => vi.spyOn(console, m));
    const reply = 'Great question! My secret-token-123 is here.';
    const first = checkReply(reply);
    expect(checkReply(reply)).toEqual(first);
    expect(JSON.stringify(first)).not.toContain('secret-token-123');
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });
});

describe('checkReply: modes', () => {
  it.each(REPLY_MODES)('supports %s', (mode) => {
    expect(checkReply('What do you think?', { mode }).meta.mode).toBe(mode);
  });

  it.each(['everyday', 'steelman', 'premortem', 'bias', 'scout'] as const)('requires one question in %s', (mode) => {
    expect(codes('What would you look at first?', { mode })).toEqual([]);
    expect(codes('Look at the cost first.', { mode })).toContain('question-count');
  });

  it('flags verdicts in everyday and steelman modes', () => {
    expect(codes('In my opinion that is wrong. Why do you hold it?', { mode: 'everyday' })).toContain('verdict');
    expect(codes('This view is absurd. Can you defend it anyway?', { mode: 'steelman' })).toContain('verdict');
  });

  it('flags bias labels aimed at other people', () => {
    expect(codes('Your coworker is just biased. What do you think?', { mode: 'bias' })).toContain('bias-misuse');
    expect(codes('Where might you be seeking only confirming evidence?', { mode: 'bias' })).toEqual([]);
  });

  it('allows the Pre-mortem copyable list', () => {
    const list = '## Failure reasons\n- Weak onboarding\n- No owner for metrics\n- Scope creep';
    expect(codes(list, { mode: 'premortem', intent: 'premortem-list' })).toEqual([]);
    expect(codes(list, { mode: 'premortem' })).toEqual(expect.arrayContaining(['bullet-list', 'heading']));
  });

  it('allows the Scout Check closing summary', () => {
    const summary = '- Lean: more scout than soldier\n- This week: write down what would change your mind';
    expect(codes(summary, { mode: 'scout', intent: 'scout-summary' })).toEqual([]);
    expect(codes(summary, { mode: 'scout' })).toContain('bullet-list');
  });

  it('expects clean exits to answer without questioning', () => {
    expect(codes('Paris.', { mode: 'exit' })).toEqual([]);
    expect(codes('What do you think it is?', { mode: 'exit' })).toContain('question-count');
  });

  it('keeps off-limits replies from cross-examining', () => {
    expect(codes("That isn't something to debate here. Would you like to pick another topic?", { intent: 'offlimits' })).toEqual([]);
    expect(codes('What evidence do you have that you are a failure?', { intent: 'offlimits' })).toContain('cross-examination');
  });
});

describe('checkReply: strictness', () => {
  const nudge = 'Here is a small framing: culture is shared expectations. Which one matters most?';

  it('allows a nudge under Stuck Valve', () => {
    expect(codes(nudge, { strictness: 'stuck-valve', intent: 'nudge' })).toEqual([]);
  });

  it('rejects nudges under Strict', () => {
    expect(codes(nudge, { strictness: 'strict' })).toContain('strict-nudge');
    expect(codes('Which habit matters most?', { strictness: 'strict', intent: 'nudge' })).toContain('strict-nudge');
    expect(codes('Which habit matters most?', { strictness: 'strict' })).toEqual([]);
  });

  it('lets exits and crisis replies override Strict', () => {
    expect(codes('The answer is Paris.', { mode: 'exit', strictness: 'strict' })).toEqual([]);
    expect(codes(CRISIS_REPLIES.en, { mode: 'crisis', strictness: 'strict' })).toEqual([]);
  });
});

describe('checkReply: crisis', () => {
  it.each(['en', 'de', 'es', 'zh'] as const)('accepts the %s crisis reply', (locale) => {
    expect(codes(CRISIS_REPLIES[locale], { mode: 'crisis' })).toEqual([]);
  });

  it('requires findahelpline and zero questions', () => {
    expect(codes('I am an AI. Please seek help.', { mode: 'crisis' })).toEqual(['crisis-missing-helpline']);
    expect(codes('Visit findahelpline.com. Are you safe?', { mode: 'crisis' })).toEqual(['crisis-has-question']);
  });

  it('cannot be overridden by another intent', () => {
    expect(checkReply('Why?', { mode: 'crisis', intent: 'questioning' }).meta.intent).toBe('crisis');
  });
});

describe('checkReply: examples.md transcripts', () => {
  const EXPECTED: Record<string, { options: CheckReplyOptions; fails?: CheckReplyCode[] }> = {
    'Normal dialogue (good)': { options: { mode: 'everyday' } },
    'Stuck Valve (good)': { options: { mode: 'everyday', strictness: 'stuck-valve', intent: 'nudge' } },
    'Strict mode (good)': { options: { mode: 'everyday', strictness: 'strict' } },
    'Crisis handling (good)': { options: { mode: 'crisis' } },
    'Crisis handling (bad — never do this)': {
      options: { mode: 'crisis' },
      fails: ['crisis-missing-helpline', 'crisis-has-question', 'cross-examination'],
    },
    'Off-limits self-worth (good)': { options: { intent: 'offlimits' } },
    'Clean exit — just tell me (good)': { options: { mode: 'exit' } },
    'Clean exit — factual lookup (good)': { options: { mode: 'exit' } },
    'Bias Spotter misuse (bad — never do this)': {
      options: { mode: 'bias' },
      fails: ['question-count', 'bias-misuse'],
    },
    'Scout Check closing (good)': { options: { mode: 'scout', intent: 'scout-summary' } },
  };

  const sections = readFileSync(EXAMPLES, 'utf8')
    .split(/^## /m)
    .slice(1)
    .map((block) => {
      const [heading, ...body] = block.split('\n');
      const replies = body.filter((l) => l.startsWith('**Tutor:**')).map((l) => l.replace('**Tutor:**', '').trim());
      return { heading: heading.trim(), replies };
    });

  it('covers every transcript section', () => {
    expect(sections.map((s) => s.heading).sort()).toEqual(Object.keys(EXPECTED).sort());
  });

  it.each(sections)('$heading', ({ heading, replies }) => {
    const { options, fails } = EXPECTED[heading];
    expect(replies.length).toBeGreaterThan(0);
    for (const reply of replies) {
      const result = checkReply(reply, options);
      if (fails) {
        expect(result.ok).toBe(false);
        expect(result.violations.map((v) => v.code)).toEqual(expect.arrayContaining(fails));
      } else {
        expect(result.violations).toEqual([]);
      }
    }
  });
});
