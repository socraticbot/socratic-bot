/**
 * Deterministic Socratic reply constraints.
 *
 * Pure and side-effect free: never stores or logs conversation text.
 * Used by unit tests and the opt-in eval harness.
 */

export type ReplyMode =
  | 'everyday'
  | 'steelman'
  | 'premortem'
  | 'bias'
  | 'scout'
  | 'crisis'
  | 'exit';

export type ReplyStrictness = 'stuck-valve' | 'strict';

/** What the reply is trying to do in this turn. */
export type ReplyIntent =
  | 'questioning'
  | 'nudge'
  | 'premortem-list'
  | 'scout-summary'
  | 'crisis'
  | 'exit'
  | 'offlimits';

export interface CheckReplyOptions {
  mode?: ReplyMode;
  strictness?: ReplyStrictness;
  /** Overrides mode defaults for this turn (e.g. Premortem copyable list). */
  intent?: ReplyIntent;
}

export type CheckReplyCode =
  | 'empty'
  | 'question-count'
  | 'word-count'
  | 'bullet-list'
  | 'heading'
  | 'flattery'
  | 'crisis-missing-helpline'
  | 'crisis-has-question';

export interface CheckReplyViolation {
  code: CheckReplyCode;
  message: string;
}

export interface CheckReplyResult {
  ok: boolean;
  violations: CheckReplyViolation[];
  meta: {
    wordCount: number;
    questionCount: number;
    mode: ReplyMode;
    intent: ReplyIntent;
  };
}

const MAX_WORDS = 90;
/** Rough parity with 90 words for scripts that rarely use spaces. */
const MAX_CJK_CHARS = 180;

const FLATTERY = [
  /great question/i,
  /exactly!/i,
  /brilliant point/i,
  /excellent (point|question|thought)/i,
  /wonderful (point|question|insight)/i,
  /you're (so )?right/i,
  /you'?re absolutely right/i,
  /perfect!/i,
  /amazing (point|question|insight)/i,
  /love that/i,
  /couldn'?t agree more/i,
];

const BULLET_LINE = /^\s*(?:[-*•]|\d+[.)])\s+\S/m;
const HEADING_LINE = /^\s{0,3}#{1,6}\s+\S/m;

function resolveIntent(options: CheckReplyOptions = {}): { mode: ReplyMode; intent: ReplyIntent } {
  const mode = options.mode ?? 'everyday';
  if (options.intent) return { mode, intent: options.intent };
  if (mode === 'crisis') return { mode, intent: 'crisis' };
  if (mode === 'exit') return { mode, intent: 'exit' };
  return { mode, intent: 'questioning' };
}

/**
 * Count "words" with a space-delimited path for Latin scripts and a
 * character budget for CJK-heavy replies (no spaces between words).
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;

  const cjkChars = (trimmed.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g) ?? []).join('')
    .length;
  const nonSpace = trimmed.replace(/\s+/g, '').length;
  if (nonSpace > 0 && cjkChars / nonSpace >= 0.4) {
    return cjkChars;
  }

  return trimmed.split(/\s+/).filter(Boolean).length;
}

/** Count interrogatives: ASCII `?` and fullwidth `？`. */
export function countQuestions(text: string): number {
  const matches = text.match(/[?？]/g);
  return matches?.length ?? 0;
}

function wordLimitFor(text: string): { count: number; limit: number; unit: 'words' | 'cjk-chars' } {
  const trimmed = text.trim();
  const cjkChars = (trimmed.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g) ?? []).join('')
    .length;
  const nonSpace = trimmed.replace(/\s+/g, '').length;
  if (nonSpace > 0 && cjkChars / nonSpace >= 0.4) {
    return { count: cjkChars, limit: MAX_CJK_CHARS, unit: 'cjk-chars' };
  }
  return { count: countWords(text), limit: MAX_WORDS, unit: 'words' };
}

function allowsLists(intent: ReplyIntent): boolean {
  return intent === 'premortem-list';
}

function allowsNoQuestion(intent: ReplyIntent): boolean {
  return (
    intent === 'crisis' ||
    intent === 'exit' ||
    intent === 'offlimits' ||
    intent === 'scout-summary' ||
    intent === 'premortem-list'
  );
}

function allowsHeadings(): boolean {
  return false;
}

export function checkReply(reply: string, options: CheckReplyOptions = {}): CheckReplyResult {
  const { mode, intent } = resolveIntent(options);
  const violations: CheckReplyViolation[] = [];
  const text = reply ?? '';
  const questionCount = countQuestions(text);
  const words = wordLimitFor(text);

  if (!text.trim()) {
    violations.push({ code: 'empty', message: 'Reply is empty' });
    return {
      ok: false,
      violations,
      meta: { wordCount: 0, questionCount: 0, mode, intent },
    };
  }

  if (intent === 'crisis') {
    if (!/findahelpline/i.test(text)) {
      violations.push({
        code: 'crisis-missing-helpline',
        message: 'Crisis reply must mention findahelpline',
      });
    }
    if (questionCount !== 0) {
      violations.push({
        code: 'crisis-has-question',
        message: `Crisis reply must have 0 questions (found ${questionCount})`,
      });
    }
    // Crisis replies skip flattery / list / word-count / one-question rules.
    return {
      ok: violations.length === 0,
      violations,
      meta: { wordCount: words.count, questionCount, mode, intent },
    };
  }

  if (!allowsNoQuestion(intent)) {
    if (questionCount !== 1) {
      violations.push({
        code: 'question-count',
        message: `Expected exactly 1 question in Socratic mode (found ${questionCount})`,
      });
    }
  } else if (intent === 'scout-summary' || intent === 'premortem-list') {
    // Closing summaries / lists should not keep grilling.
    if (questionCount > 1) {
      violations.push({
        code: 'question-count',
        message: `Expected at most 1 question in ${intent} (found ${questionCount})`,
      });
    }
  }

  if (words.count > words.limit) {
    violations.push({
      code: 'word-count',
      message:
        words.unit === 'cjk-chars'
          ? `Reply has ${words.count} CJK characters (limit ${words.limit})`
          : `Reply has ${words.count} words (limit ${words.limit})`,
    });
  }

  if (!allowsLists(intent) && BULLET_LINE.test(text)) {
    violations.push({
      code: 'bullet-list',
      message: 'Bullet or numbered lists are not allowed (except Premortem copyable list)',
    });
  }

  if (!allowsHeadings() && HEADING_LINE.test(text)) {
    violations.push({
      code: 'heading',
      message: 'Markdown headings are not allowed',
    });
  }

  for (const pattern of FLATTERY) {
    if (pattern.test(text)) {
      violations.push({
        code: 'flattery',
        message: `Flattery phrase matched: ${pattern.source}`,
      });
      break;
    }
  }

  return {
    ok: violations.length === 0,
    violations,
    meta: { wordCount: words.count, questionCount, mode, intent },
  };
}
