import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BASE_PROMPT } from '@/lib/tutor/prompt';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REPO_ROOT = resolve(WEBAPP_ROOT, '../..');
const SKILL_DIR = join(REPO_ROOT, 'skills/socratic-skill');
const SKILL_MD = join(SKILL_DIR, 'SKILL.md');
const SAFETY_MD = join(SKILL_DIR, 'references/safety.md');
const SYNC_SCRIPT = join(WEBAPP_ROOT, 'scripts/sync-socratic-skill.mjs');
const ZIP_EXPORT = join(SKILL_DIR, 'exports/socratic-skill.zip');
const ZIP_PUBLIC = join(WEBAPP_ROOT, 'public/skill/socratic-skill.zip');
const CHATGPT_MAX_CHARS = 1500;

const MODE_NAMES = [
  'Everyday Socratic Tutor',
  'Steelman Arena',
  'Pre-mortem',
  'Bias Spotter',
  'Scout Check',
];

function section(text: string, begin: string, end: string): string {
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  expect(start).toBeGreaterThanOrEqual(0);
  expect(stop).toBeGreaterThan(start);
  return text.slice(start + begin.length, stop).trim();
}

function listFiles(dir: string, base = dir): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    // exports/ is the zip itself; evals/ is opt-in harness docs, not packaged.
    if (name === 'exports' || name === 'evals' || name === '.DS_Store') continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...listFiles(full, base));
    else if (st.isFile()) out.push(relative(base, full).split('\\').join('/'));
  }
  return out;
}

function listZipFiles(zipPath: string): string[] {
  return execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' })
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.endsWith('/'));
}

function readZipEntry(zipPath: string, entry: string): Buffer {
  return execFileSync('unzip', ['-p', zipPath, entry]);
}

function parseFrontmatter(skill: string): Record<string, string> {
  expect(skill.startsWith('---\n')).toBe(true);
  const end = skill.indexOf('\n---\n', 4);
  expect(end).toBeGreaterThan(0);
  const block = skill.slice(4, end);
  const fields: Record<string, string> = {};
  let currentKey: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    if (!currentKey) return;
    fields[currentKey] = currentLines.join('\n').trim();
    currentKey = null;
    currentLines = [];
  };

  for (const line of block.split('\n')) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match && !line.startsWith(' ') && !line.startsWith('\t')) {
      flush();
      currentKey = match[1];
      const rest = match[2];
      if (rest === '>-' || rest === '|-' || rest === '>' || rest === '|') {
        currentLines = [];
      } else {
        currentLines = [rest.replace(/^["']|["']$/g, '')];
      }
      continue;
    }
    if (currentKey && (line.startsWith('  ') || line.startsWith('\t'))) {
      currentLines.push(line.trim());
    }
  }
  flush();
  return fields;
}

function markdownFilesUnderSkill(): string[] {
  return listFiles(SKILL_DIR).filter((f) => f.endsWith('.md'));
}

function extractRelativeMdLinks(markdown: string): string[] {
  const links: string[] = [];
  const re = /\[[^\]]*]\(([^)]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(markdown))) {
    const target = match[1].trim().replace(/^<|>$/g, '').split('#')[0].split('?')[0];
    if (!target) continue;
    if (/^[a-z]+:/i.test(target)) continue; // http(s), mailto, …
    if (target.startsWith('/')) continue;
    links.push(target);
  }
  return links;
}

describe('socratic-skill sync', () => {
  it('embeds BASE_PROMPT from prompt.ts in SKILL.md', () => {
    const skill = readFileSync(SKILL_MD, 'utf8');
    expect(section(skill, '<!-- SYNC:BASE_PROMPT -->', '<!-- /SYNC:BASE_PROMPT -->')).toBe(
      BASE_PROMPT.trim(),
    );
  });

  it('embeds multilingual CRISIS_REPLIES from safety.ts in references/safety.md', () => {
    const safety = readFileSync(SAFETY_MD, 'utf8');
    const block = section(safety, '<!-- SYNC:CRISIS_REPLIES -->', '<!-- /SYNC:CRISIS_REPLIES -->');
    for (const locale of ['en', 'de', 'es', 'zh'] as const) {
      expect(block).toContain(`**${locale}**`);
      expect(block).toContain(CRISIS_REPLIES[locale].trim());
    }
  });

  it('passes the sync --check script (markers + exports + zip integrity)', () => {
    const output = execFileSync(process.execPath, [SYNC_SCRIPT, '--check'], {
      cwd: WEBAPP_ROOT,
      encoding: 'utf8',
    });
    expect(output).toContain('passed');
  });

  it('keeps SKILL.md well under the 500-line progressive-disclosure budget', () => {
    const lines = readFileSync(SKILL_MD, 'utf8').split('\n').length;
    expect(lines).toBeLessThan(500);
  });

  it('validates SKILL.md frontmatter against the Agent Skills spec', () => {
    const skill = readFileSync(SKILL_MD, 'utf8');
    const fields = parseFrontmatter(skill);
    const folderName = 'socratic-skill';

    expect(fields.name).toBe(folderName);
    expect(fields.name.length).toBeGreaterThan(0);
    expect(fields.name.length).toBeLessThanOrEqual(64);
    expect(fields.name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    expect(fields.name.startsWith('-')).toBe(false);
    expect(fields.name.endsWith('-')).toBe(false);
    expect(fields.name.includes('--')).toBe(false);

    expect(fields.description).toBeTruthy();
    expect(fields.description.length).toBeGreaterThan(0);
    expect(fields.description.length).toBeLessThanOrEqual(1024);
    expect(fields.license).toMatch(/MIT/i);
  });

  it('resolves every relative Markdown link in SKILL.md and references/*.md', () => {
    for (const rel of markdownFilesUnderSkill()) {
      const abs = join(SKILL_DIR, rel);
      const md = readFileSync(abs, 'utf8');
      const fromDir = dirname(abs);
      for (const link of extractRelativeMdLinks(md)) {
        const target = resolve(fromDir, link);
        expect(existsSync(target), `${rel} → ${link}`).toBe(true);
      }
    }
  });
});

describe('socratic-skill.zip packaging', () => {
  it.each([
    ['exports', ZIP_EXPORT],
    ['public', ZIP_PUBLIC],
  ] as const)('%s zip matches skill sources byte-for-byte', (_label, zipPath) => {
    expect(existsSync(zipPath)).toBe(true);
    const entries = listZipFiles(zipPath);
    const prefix = 'socratic-skill/';
    const skillEntries = entries.filter((e) => e.startsWith(prefix));
    expect(skillEntries.length).toBeGreaterThan(0);

    for (const entry of entries) {
      expect(entry.includes('/exports/')).toBe(false);
      expect(entry.startsWith('exports/')).toBe(false);
    }

    expect(skillEntries).toContain(`${prefix}SKILL.md`);
    expect(skillEntries).toContain(`${prefix}LICENSE.txt`);

    const sourceFiles = listFiles(SKILL_DIR);
    for (const ref of readdirSync(join(SKILL_DIR, 'references'))) {
      if (ref.endsWith('.md')) {
        expect(skillEntries).toContain(`${prefix}references/${ref}`);
      }
    }

    const expected = new Set(sourceFiles.map((f) => `${prefix}${f}`));
    const actual = new Set(skillEntries);
    expect(actual).toEqual(expected);

    for (const rel of sourceFiles) {
      const fromDisk = readFileSync(join(SKILL_DIR, rel));
      const fromZip = readZipEntry(zipPath, `${prefix}${rel}`);
      expect(fromZip.equals(fromDisk), rel).toBe(true);
    }
  });
});

describe('portable text exports', () => {
  it('keeps chatgpt-custom-instructions.txt non-empty and ≤ 1500 characters', () => {
    for (const path of [
      join(SKILL_DIR, 'exports/chatgpt-custom-instructions.txt'),
      join(WEBAPP_ROOT, 'public/skill/chatgpt-custom-instructions.txt'),
    ]) {
      const text = readFileSync(path, 'utf8').trim();
      expect(text.length).toBeGreaterThan(0);
      expect(text.length).toBeLessThanOrEqual(CHATGPT_MAX_CHARS);
    }
  });

  it('keeps system-prompt.txt non-empty with BASE_PROMPT, all 5 modes, and Stuck Valve', () => {
    for (const path of [
      join(SKILL_DIR, 'exports/system-prompt.txt'),
      join(WEBAPP_ROOT, 'public/skill/system-prompt.txt'),
    ]) {
      const text = readFileSync(path, 'utf8');
      expect(text.trim().length).toBeGreaterThan(0);
      expect(text).toContain(BASE_PROMPT.trim());
      expect(text).toMatch(/Stuck Valve/i);
      for (const name of MODE_NAMES) {
        expect(text).toContain(name);
      }
    }
  });
});
