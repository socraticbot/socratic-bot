#!/usr/bin/env node
/**
 * Keep skills/socratic-skill in sync with the webapp tutor sources, and
 * regenerate portable exports under skills/.../exports and public/skill.
 *
 * Usage:
 *   node scripts/sync-socratic-skill.mjs --check   # fail on drift (CI / tests)
 *   node scripts/sync-socratic-skill.mjs --write    # rewrite synced sections + exports
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listSkillSourceFiles, zipIntegrityProblems } from './skill-zip.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEBAPP_ROOT = resolve(__dirname, '..');
const REPO_ROOT = resolve(WEBAPP_ROOT, '../..');
const SKILL_DIR = join(REPO_ROOT, 'skills/socratic-skill');
const SKILL_MD = join(SKILL_DIR, 'SKILL.md');
const SAFETY_MD = join(SKILL_DIR, 'references/safety.md');
const EXPORTS_DIR = join(SKILL_DIR, 'exports');
const PUBLIC_SKILL_DIR = join(WEBAPP_ROOT, 'public/skill');
const PROMPT_TS = join(WEBAPP_ROOT, 'lib/tutor/prompt.ts');
const SAFETY_TS = join(WEBAPP_ROOT, 'lib/tutor/safety.ts');

const BASE_BEGIN = '<!-- SYNC:BASE_PROMPT -->';
const BASE_END = '<!-- /SYNC:BASE_PROMPT -->';
const CRISIS_BEGIN = '<!-- SYNC:CRISIS_REPLIES -->';
const CRISIS_END = '<!-- /SYNC:CRISIS_REPLIES -->';

const mode = process.argv.includes('--write')
  ? 'write'
  : process.argv.includes('--check')
    ? 'check'
    : null;

if (!mode) {
  console.error('Usage: node scripts/sync-socratic-skill.mjs --check | --write');
  process.exit(2);
}

function extractTemplateLiteral(source, exportName) {
  const re = new RegExp(
    `export const ${exportName}\\s*=\\s*\`([\\s\\S]*?)\`;`,
    'm',
  );
  const match = source.match(re);
  if (!match) {
    throw new Error(`Could not find export const ${exportName} = \`...\` in source`);
  }
  return match[1].replace(/\\`/g, '`').replace(/\\\$/g, '$').replace(/\\\\/g, '\\');
}

function unquoteTsString(raw, quote) {
  return raw
    .replace(new RegExp(`\\\\${quote}`, 'g'), quote)
    .replace(/\\n/g, '\n')
    .replace(/\\\\/g, '\\');
}

function extractCrisisReplies(source) {
  const block = source.match(/export const CRISIS_REPLIES[^=]*=\s*\{([\s\S]*?)\n\};/);
  if (!block) throw new Error('Could not find CRISIS_REPLIES object in safety.ts');
  const replies = {};
  for (const locale of ['en', 'de', 'es', 'zh']) {
    const localeBlock = block[1].match(
      new RegExp(`${locale}:\\s*([\\s\\S]*?)(?=\\n\\s*(?:en|de|es|zh):|$)`),
    );
    if (!localeBlock) throw new Error(`Missing CRISIS_REPLIES.${locale}`);
    // Concatenated '…' / "…" string parts (handles apostrophes inside double quotes).
    const parts = [...localeBlock[1].matchAll(/(['"])((?:\\.|(?!\1).)*)\1/g)].map((m) =>
      unquoteTsString(m[2], m[1]),
    );
    if (parts.length === 0) throw new Error(`No string parts for CRISIS_REPLIES.${locale}`);
    replies[locale] = parts.join('');
  }
  return replies;
}

function replaceMarkedSection(text, begin, end, inner) {
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  if (start === -1 || stop === -1 || stop < start) {
    throw new Error(`Missing markers ${begin} ... ${end}`);
  }
  return `${text.slice(0, start + begin.length)}\n${inner.trim()}\n${text.slice(stop)}`;
}

function readMarkedSection(text, begin, end) {
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  if (start === -1 || stop === -1 || stop < start) {
    throw new Error(`Missing markers ${begin} ... ${end}`);
  }
  return text.slice(start + begin.length, stop).trim();
}

function formatCrisisMarkdown(replies) {
  return ['en', 'de', 'es', 'zh']
    .map((locale) => `**${locale}**\n\n${replies[locale].trim()}`)
    .join('\n\n');
}

function buildSystemPrompt(basePrompt) {
  return `${basePrompt.trim()}

Language: reply in the language the person writes in. Safety rules apply in every language.

Strictness (default = Stuck Valve):
- Stuck Valve (default): stay Socratic while they reason; if they sincerely try and remain stuck (~2–3 stuck turns) or ask for a hint, give a brief concrete nudge/framing, then invite them back with one question.
- Strict: never hand over conclusions or explanations; questions only until they explicitly exit ("just tell me", "stop Socratic").

Modes (default = Everyday Socratic Tutor). Switch when asked:
1. Everyday Socratic Tutor — one question, name the reasoning move, ask for the strongest case against their view before countering.
2. Steelman Arena — strongest case for a view they disagree with; pressure-test without judging the view.
3. Pre-mortem — "It failed five years from now. Why?" → three reasons → one follow-up each → copyable list.
4. Bias Spotter — look for bias in their own reasoning; never use bias names to dismiss others.
5. Scout Check — five thought experiments → scout/soldier lean → one weekly tip.

Clean exit (drop Socratic mode immediately): crisis/distress, off-limits self-worth topics, plain factual lookups, or explicit "just tell me".

Privacy: assume no conversation storage or logging.
`;
}

function buildChatgptInstructions() {
  // ChatGPT custom instructions are short (~1500 chars). Keep the non-negotiables;
  // the full BASE_PROMPT lives in system-prompt.txt / SKILL.md.
  return `You are Socratic Bot. Help people reason better on their own.

SAFETY FIRST: Crisis/hopelessness/self-harm/abuse → warm reply, say you are an AI, point to findahelpline.com or local emergency services. No questioning. Self-worth, guilt, body, or a specific relationship are off limits even when calm.

DEFAULT strictness = Stuck Valve: stay Socratic; if they sincerely try and stay stuck (~2–3 turns) or ask for a hint, give a brief nudge then one question. "Strict mode" = questions only, no answers/explanations until they exit.

DEFAULT mode = Everyday Socratic Tutor. Also: Steelman Arena, Pre-mortem, Bias Spotter (own reasoning only), Scout Check (5 thought experiments → scout/soldier lean → one weekly tip).

How you talk: exactly one question per reply; under 90 words; plain sentences; name the reasoning move; ask for the strongest case against their view before countering; praise reasoning not conclusions; no flattery; neutral on contested values; reply in their language.

Clean exit: crisis, off-limits self-worth topics, factual lookups, or "just tell me".`;
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function writeZip(outPath) {
  const staging = mkdtempSync(join(tmpdir(), 'socratic-skill-'));
  const stagedSkill = join(staging, 'socratic-skill');
  try {
    // Copy skill contents except exports/ and evals/.
    for (const file of listSkillSourceFiles(SKILL_DIR)) {
      const target = join(stagedSkill, file);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(SKILL_DIR, file), target);
    }
    const zipPath = resolve(outPath);
    if (existsSync(zipPath)) rmSync(zipPath);
    execFileSync('zip', ['-qr', zipPath, 'socratic-skill'], {
      cwd: staging,
      stdio: 'pipe',
    });
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
}

const promptSource = readFileSync(PROMPT_TS, 'utf8');
const safetySource = readFileSync(SAFETY_TS, 'utf8');
const basePrompt = extractTemplateLiteral(promptSource, 'BASE_PROMPT');
const crisisReplies = extractCrisisReplies(safetySource);
const crisisMarkdown = formatCrisisMarkdown(crisisReplies);

const skillMd = readFileSync(SKILL_MD, 'utf8');
const safetyMd = readFileSync(SAFETY_MD, 'utf8');

const currentBase = readMarkedSection(skillMd, BASE_BEGIN, BASE_END);
const currentCrisis = readMarkedSection(safetyMd, CRISIS_BEGIN, CRISIS_END);

const baseMatches = currentBase === basePrompt.trim();
const crisisMatches = currentCrisis === crisisMarkdown.trim();

const systemPrompt = buildSystemPrompt(basePrompt);
const chatgptInstructions = buildChatgptInstructions();

const expectedExports = {
  'system-prompt.txt': systemPrompt,
  'chatgpt-custom-instructions.txt': `${chatgptInstructions}\n`,
};

function exportMatches() {
  const mismatches = [];
  for (const [name, content] of Object.entries(expectedExports)) {
    for (const dir of [EXPORTS_DIR, PUBLIC_SKILL_DIR]) {
      const path = join(dir, name);
      if (!existsSync(path)) {
        mismatches.push(`missing ${path}`);
        continue;
      }
      const onDisk = readFileSync(path, 'utf8');
      if (onDisk !== content) mismatches.push(`drift in ${path}`);
    }
  }
  const zipExport = join(EXPORTS_DIR, 'socratic-skill.zip');
  const zipPublic = join(PUBLIC_SKILL_DIR, 'socratic-skill.zip');
  if (!existsSync(zipExport)) mismatches.push(`missing ${zipExport}`);
  if (!existsSync(zipPublic)) mismatches.push(`missing ${zipPublic}`);
  if (existsSync(zipExport) && existsSync(zipPublic)) {
    const a = sha256(readFileSync(zipExport));
    const b = sha256(readFileSync(zipPublic));
    if (a !== b) mismatches.push('zip hash mismatch between exports/ and public/skill/');
  }
  // Both copies can be identically stale, so compare contents with the sources.
  for (const zip of [zipExport, zipPublic]) {
    if (existsSync(zip)) mismatches.push(...zipIntegrityProblems(zip, SKILL_DIR));
  }
  return mismatches;
}

if (mode === 'check') {
  const problems = [];
  if (!baseMatches) problems.push('SKILL.md BASE_PROMPT section out of sync with prompt.ts');
  if (!crisisMatches) problems.push('references/safety.md CRISIS_REPLIES out of sync with safety.ts');
  problems.push(...exportMatches());
  if (problems.length) {
    console.error('socratic-skill sync check failed:');
    for (const p of problems) console.error(`  - ${p}`);
    console.error('Run: node scripts/sync-socratic-skill.mjs --write');
    process.exit(1);
  }
  console.log('socratic-skill sync check passed');
  process.exit(0);
}

// --write
const nextSkillMd = replaceMarkedSection(skillMd, BASE_BEGIN, BASE_END, basePrompt);
const nextSafetyMd = replaceMarkedSection(safetyMd, CRISIS_BEGIN, CRISIS_END, crisisMarkdown);
writeFileSync(SKILL_MD, nextSkillMd);
writeFileSync(SAFETY_MD, nextSafetyMd);

ensureDir(EXPORTS_DIR);
ensureDir(PUBLIC_SKILL_DIR);

for (const [name, content] of Object.entries(expectedExports)) {
  const exportPath = join(EXPORTS_DIR, name);
  const publicPath = join(PUBLIC_SKILL_DIR, name);
  writeFileSync(exportPath, content);
  writeFileSync(publicPath, content);
}

const zipExport = join(EXPORTS_DIR, 'socratic-skill.zip');
writeZip(zipExport);
copyFileSync(zipExport, join(PUBLIC_SKILL_DIR, 'socratic-skill.zip'));

console.log('Wrote synced SKILL.md, references/safety.md, and exports');
