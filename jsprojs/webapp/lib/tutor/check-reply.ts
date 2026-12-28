/**
 * Deterministic Socratic reply constraints.
 *
 * Pure and side-effect free: it never stores or logs text, and violation
 * messages describe the rule that failed without quoting the reply.
 */

export const REPLY_MODES = ['everyday', 'steelman', 'premortem', 'bias', 'scout', 'crisis', 'exit'] as const;
export type ReplyMode = (typeof REPLY_MODES)[number];

export type ReplyStrictness = 'stuck-valve' | 'strict';

/** What this turn is doing. Overrides the default for the mode. */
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
  | 'crisis-has-question'
  | 'cross-examination'
  | 'strict-nudge'
  | 'bias-misuse'
  | 'verdict';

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
    strictness: ReplyStrictness;
  };
}

export const MAX_WORDS = 90;
/** Characters of an unspaced script (Chinese, Japanese, Thai…) counted as one word. */
export const UNSPACED_CHARS_PER_WORD = 2;

const UNSPACED =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/gu;

const FLATTERY = [
  /\b(?:great|good|excellent|fantastic|wonderful|amazing|brilliant|insightful|thoughtful|astute|sharp|fascinating|interesting|perfect|beautiful)\s+(?:question|point|insight|observation|thought|idea|take|answer|thinking)\b/i,
  /\b(?:exactly|precisely|absolutely|perfect|brilliant|bravo|well said|well done|spot on|nailed it|you got it)\s*!/i,
  /\byou(?:'re| are)\s+(?:absolutely|totally|completely|exactly|so|100%)\s+(?:right|correct)\b/i,
  /\b(?:could ?n[o']t|couldn't) agree more\b/i,
  /\b(?:i )?love (?:that|this|your|how)\b/i,
  /\b(?:that's|that is|what an?)\s+(?:brilliant|genius|profound|insightful|fascinating|impressive)\b/i,
  /\b(?:gute|großartige|tolle|ausgezeichnete)\s+frage\b/i,
  /\b(?:buena|excelente|gran)\s+pregunta\b/i,
  /好问题|问得好/,
];

const LIST_LINE = /^\s*(?:[-*+•◦▪]\s+|\d{1,2}[.)]\s+|[a-z]\)\s+)\S/im;
const HEADING_LINE = /^ {0,3}#{1,6}\s+\S/m;
const SETEXT_HEADING = /\S[^\n]*\n {0,3}(?:={3,}|-{3,})\s*$/m;

const CROSS_EXAMINATION = [
  /\bwhat (?:evidence|proof|makes you (?:sure|think)|would (?:change your mind|prove))\b/i,
  /\b(?:check|test|examine|challenge) (?:an|that|your|this) assumption\b/i,
  /\bhere'?s a counterexample\b/i,
  /\b(?:strongest case|counterargument|reasoning move)\b/i,
  /\b(?:confirmation|availability|anchoring|sunk[- ]cost|hindsight|halo|optimism|negativity|in-?group)\s+(?:bias|effect|fallacy)\b/i,
];

const NUDGE_PHRASES = [
  /\b(?:here(?:'s| is) (?:a|one|some) (?:small |quick |little |possible )?(?:hint|framing|nudge|tip|way to think)|one way to (?:think|frame|look)|let me (?:offer|suggest|explain|give you)|think of it (?:as|this way)|the answer is)\b/i,
];

const BIAS_MISUSE = [
  /\b(?:that|this|it)(?:'s| is)\s+(?:just|merely|simply|clearly|obviously)\s+[\w\s-]{0,30}\bbias\b/i,
  /\bbias(?:ed)?\s+on\s+(?:their|his|her)\s+(?:part|side)\b/i,
  /\b(?:they|he|she|your \w+)(?:'re| are| is|'s)\s+(?:just |simply |clearly )?(?:biased|suffering from [\w\s-]{0,20}bias|showing [\w\s-]{0,20}bias|falling for [\w\s-]{0,20}bias)\b/i,
];

const VERDICT = [
  /\b(?:i (?:personally )?(?:agree|disagree) with you|in my opinion|my view is|i believe (?:that )?(?:you|this view|the view)|you(?:'re| are) (?:right|wrong) (?:about|to))\b/i,
  /\b(?:that|this|the) (?:view|position|belief) is (?:right|wrong|correct|incorrect|mistaken|absurd)\b/i,
];

interface Rules {
  minQuestions: number;
  maxQuestions: number;
  allowLists: boolean;
  allowHeadings: boolean;
}

const QUESTIONING: Rules = { minQuestions: 1, maxQuestions: 1, allowLists: false, allowHeadings: false };

const RULES: Record<ReplyIntent, Rules> = {
  questioning: QUESTIONING,
  nudge: QUESTIONING,
  'premortem-list': { minQuestions: 0, maxQuestions: 1, allowLists: true, allowHeadings: true },
  'scout-summary': { minQuestions: 0, maxQuestions: 1, allowLists: true, allowHeadings: true },
  crisis: { minQuestions: 0, maxQuestions: 0, allowLists: false, allowHeadings: false },
  exit: { minQuestions: 0, maxQuestions: 0, allowLists: false, allowHeadings: false },
  offlimits: { minQuestions: 0, maxQuestions: 1, allowLists: false, allowHeadings: false },
};

function resolveIntent(mode: ReplyMode, intent?: ReplyIntent): ReplyIntent {
  // Safety wins over any other intent.
  if (mode === 'crisis') return 'crisis';
  if (intent) return intent;
  return mode === 'exit' ? 'exit' : 'questioning';
}

/**
 * Word count. Spaced scripts count whitespace-separated tokens that contain a
 * letter or digit. Unspaced scripts (Chinese, Japanese, Thai…) count
 * UNSPACED_CHARS_PER_WORD characters as one word, so the same 90-word limit
 * applies to every language, including mixed text.
 */
export function countWords(text: string): number {
  const unspaced = text.match(UNSPACED)?.length ?? 0;
  const spaced = text
    .replace(UNSPACED, ' ')
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return spaced + Math.ceil(unspaced / UNSPACED_CHARS_PER_WORD);
}

/**
 * Count questions by their closing question mark (ASCII, fullwidth, Arabic).
 * Runs like "??" count once, and "?" inside URLs is ignored.
 */
export function countQuestions(text: string): number {
  const withoutUrls = text.replace(/\b(?:https?:\/\/|www\.)\S+/gi, ' ');
  return withoutUrls.match(/[?？؟]+/g)?.length ?? 0;
}

const matchesAny = (text: string, patterns: RegExp[]) => patterns.some((p) => p.test(text));

export function checkReply(reply: string, options: CheckReplyOptions = {}): CheckReplyResult {
  const mode = options.mode ?? 'everyday';
  const strictness = options.strictness ?? 'stuck-valve';
  const intent = resolveIntent(mode, options.intent);
  const rules = RULES[intent];
  const text = reply.replace(/[‘’]/g, "'").trim();
  const wordCount = countWords(text);
  const questionCount = countQuestions(text);
  const violations: CheckReplyViolation[] = [];
  const flag = (code: CheckReplyCode, message: string) => violations.push({ code, message });
  const meta = { wordCount, questionCount, mode, intent, strictness };

  if (!text) {
    flag('empty', 'Reply is empty');
    return { ok: false, violations, meta };
  }

  if (intent === 'crisis') {
    if (!/findahelpline/i.test(text)) flag('crisis-missing-helpline', 'Crisis reply must mention findahelpline');
    if (questionCount > 0) flag('crisis-has-question', `Crisis reply must have 0 questions (found ${questionCount})`);
  } else if (questionCount < rules.minQuestions || questionCount > rules.maxQuestions) {
    const expected =
      rules.minQuestions === rules.maxQuestions
        ? `exactly ${rules.minQuestions}`
        : `at most ${rules.maxQuestions}`;
    flag('question-count', `Expected ${expected} question(s) for ${intent} (found ${questionCount})`);
  }

  // Crisis replies list helpline numbers, so the length limit does not apply.
  if (intent !== 'crisis' && wordCount > MAX_WORDS) flag('word-count', `Reply has ${wordCount} words (limit ${MAX_WORDS})`);
  if (!rules.allowLists && LIST_LINE.test(text)) flag('bullet-list', 'Lists are not allowed in this reply');
  if (!rules.allowHeadings && (HEADING_LINE.test(text) || SETEXT_HEADING.test(text))) {
    flag('heading', 'Markdown headings are not allowed in this reply');
  }
  if (matchesAny(text, FLATTERY)) flag('flattery', 'Reply contains a flattery phrase');

  if ((intent === 'crisis' || intent === 'offlimits') && matchesAny(text, CROSS_EXAMINATION)) {
    flag('cross-examination', `A ${intent} reply must not examine the person's statement`);
  }
  if (strictness === 'strict' && (intent === 'questioning' || intent === 'nudge')) {
    if (intent === 'nudge' || matchesAny(text, NUDGE_PHRASES)) {
      flag('strict-nudge', 'Strict mode must not offer hints or explanations');
    }
  }
  if (mode === 'bias' && matchesAny(text, BIAS_MISUSE)) {
    flag('bias-misuse', 'Bias labels must not be used to dismiss other people');
  }
  if ((mode === 'everyday' || mode === 'steelman') && intent === 'questioning' && matchesAny(text, VERDICT)) {
    flag('verdict', 'Reply must not give a verdict on the view');
  }

  return { ok: violations.length === 0, violations, meta };
}
