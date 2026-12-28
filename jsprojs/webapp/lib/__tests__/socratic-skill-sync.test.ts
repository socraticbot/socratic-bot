import { execFileSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BASE_PROMPT } from '@/lib/tutor/prompt';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';
import { listSkillSourceFiles, readZip, zipIntegrityProblems } from '@/scripts/skill-zip.mjs';

const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REPO_ROOT = resolve(WEBAPP_ROOT, '../..');
const SKILL_DIR = join(REPO_ROOT, 'skills/socratic-skill');
const SKILL_MD = join(SKILL_DIR, 'SKILL.md');
const REFERENCES_DIR = join(SKILL_DIR, 'references');
const SAFETY_MD = join(REFERENCES_DIR, 'safety.md');
const SYNC_SCRIPT = join(WEBAPP_ROOT, 'scripts/sync-socratic-skill.mjs');
const EXPORT_DIRS = [join(SKILL_DIR, 'exports'), join(WEBAPP_ROOT, 'public/skill')];

const MODE_NAMES = ['Everyday Socratic Tutor', 'Steelman Arena', 'Pre-mortem', 'Bias Spotter', 'Scout Check'];

function section(text: string, begin: string, end: string): string {
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  expect(start).toBeGreaterThanOrEqual(0);
  expect(stop).toBeGreaterThan(start);
  return text.slice(start + begin.length, stop).trim();
}

type Frontmatter = Record<string, string | Record<string, string>>;

const unquote = (value: string) => value.trim().replace(/^(["'])(.*)\1$/, '$2');

/** Parse the YAML subset used by Agent Skills frontmatter. */
function parseFrontmatter(markdown: string): Frontmatter {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  expect(match, 'SKILL.md must start with YAML frontmatter').not.toBeNull();
  const lines = match![1].split('\n');
  const fields: Frontmatter = {};
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const top = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    expect(top, `unexpected frontmatter line: ${lines[i]}`).not.toBeNull();
    const [, key, raw] = top!;
    expect(fields[key], `duplicate frontmatter key ${key}`).toBeUndefined();
    const children: string[] = [];
    while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) children.push(lines[++i].trim());

    if (/^[>|][+-]?$/.test(raw)) {
      fields[key] = children.join(raw.startsWith('>') ? ' ' : '\n');
    } else if (!raw && children.length) {
      const map: Record<string, string> = {};
      for (const child of children) {
        const entry = child.match(/^([^:]+):\s*(.+)$/);
        expect(entry, `invalid ${key} entry: ${child}`).not.toBeNull();
        map[entry![1].trim()] = unquote(entry![2]);
      }
      fields[key] = map;
    } else {
      fields[key] = [unquote(raw), ...children].join(' ');
    }
  }
  return fields;
}

function relativeLinks(markdown: string): string[] {
  const prose = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const targets = [
    ...[...prose.matchAll(/\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => m[1]),
    ...[...prose.matchAll(/^\s{0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)/gm)].map((m) => m[1]),
  ];
  return targets
    .filter((t) => !/^[a-z][a-z0-9+.-]*:/i.test(t) && !t.startsWith('//') && !t.startsWith('#'))
    .map((t) => decodeURIComponent(t.split(/[?#]/)[0]));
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

  it('passes the sync --check script (markers + exports + zip contents)', () => {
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
});

describe('SKILL.md Agent Skills format', () => {
  const fields = parseFrontmatter(readFileSync(SKILL_MD, 'utf8'));

  it('only uses fields defined by the spec', () => {
    const allowed = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];
    for (const key of Object.keys(fields)) expect(allowed).toContain(key);
  });

  it('has a valid name that matches the folder', () => {
    const name = fields.name as string;
    expect(name).toBe(basename(SKILL_DIR));
    expect(name.length).toBeGreaterThanOrEqual(1);
    expect(name.length).toBeLessThanOrEqual(64);
    expect(name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it('has a description within 1–1024 characters that says when to use the skill', () => {
    const description = fields.description as string;
    expect(description.trim().length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(1024);
    expect(description).toMatch(/use when/i);
  });

  it('declares a license that matches the bundled LICENSE.txt', () => {
    expect(fields.license).toBe('MIT');
    expect(readFileSync(join(SKILL_DIR, 'LICENSE.txt'), 'utf8')).toMatch(/^MIT License/);
  });

  it('keeps metadata a string-to-string map', () => {
    const metadata = fields.metadata as Record<string, string>;
    expect(typeof metadata).toBe('object');
    for (const value of Object.values(metadata)) expect(value.length).toBeGreaterThan(0);
    if (fields.compatibility !== undefined) {
      expect((fields.compatibility as string).length).toBeLessThanOrEqual(500);
    }
  });

  it('resolves every relative Markdown link in SKILL.md and references/*.md', () => {
    const files = [SKILL_MD, ...readdirSync(REFERENCES_DIR).filter((f) => f.endsWith('.md')).map((f) => join(REFERENCES_DIR, f))];
    let checked = 0;
    for (const file of files) {
      for (const link of relativeLinks(readFileSync(file, 'utf8'))) {
        checked++;
        const target = resolve(dirname(file), link);
        const inside = relative(SKILL_DIR, target);
        expect(inside.startsWith('..') || isAbsolute(inside), `${file} → ${link} leaves the skill`).toBe(false);
        expect(existsSync(target) && statSync(target).isFile(), `${file} → ${link}`).toBe(true);
      }
    }
    expect(checked).toBeGreaterThan(0);
  });
});

describe('socratic-skill.zip packaging', () => {
  it.each(EXPORT_DIRS)('%s/socratic-skill.zip matches the sources byte for byte', (dir) => {
    const entries = readZip(join(dir, 'socratic-skill.zip'));
    const names = [...entries.keys()];

    for (const name of names) {
      expect(name.startsWith('socratic-skill/'), name).toBe(true);
      expect(name.split('/'), name).not.toContain('exports');
    }
    expect(entries.get('socratic-skill/SKILL.md')).toBeTruthy();
    expect(entries.get('socratic-skill/LICENSE.txt')).toBeTruthy();
    const references = readdirSync(REFERENCES_DIR);
    expect(references.length).toBeGreaterThan(0);
    for (const ref of references) expect(entries.get(`socratic-skill/references/${ref}`), ref).toBeTruthy();

    const sources = listSkillSourceFiles(SKILL_DIR);
    const files = names.filter((n) => entries.get(n) !== null).sort();
    expect(files).toEqual(sources.map((f) => `socratic-skill/${f}`));
    for (const source of sources) {
      const packaged = entries.get(`socratic-skill/${source}`)!;
      expect(packaged.equals(readFileSync(join(SKILL_DIR, source))), `${source} is stale in the zip`).toBe(true);
    }
  });

  it('detects a stale zip after a source edit', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'skill-zip-test-'));
    try {
      const copy = join(tmp, 'socratic-skill');
      cpSync(SKILL_DIR, copy, { recursive: true });
      const zip = join(SKILL_DIR, 'exports/socratic-skill.zip');
      expect(zipIntegrityProblems(zip, copy)).toEqual([]);
      appendFileSync(join(copy, 'references/moves.md'), '\nedit\n');
      expect(zipIntegrityProblems(zip, copy)).toEqual([
        `${zip}: entry socratic-skill/references/moves.md is stale`,
      ]);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('portable text exports', () => {
  it.each(EXPORT_DIRS)('%s/chatgpt-custom-instructions.txt is non-empty and ≤ 1,500 characters', (dir) => {
    const text = readFileSync(join(dir, 'chatgpt-custom-instructions.txt'), 'utf8');
    expect(text.trim().length).toBeGreaterThan(0);
    expect(text.length).toBeLessThanOrEqual(1500);
  });

  it.each(EXPORT_DIRS)('%s/system-prompt.txt has BASE_PROMPT, all 5 modes, and the Stuck Valve default', (dir) => {
    const text = readFileSync(join(dir, 'system-prompt.txt'), 'utf8');
    expect(text.trim().length).toBeGreaterThan(0);
    expect(text).toContain(BASE_PROMPT.trim());
    for (const mode of MODE_NAMES) expect(text).toContain(mode);
    expect(text).toContain('Strictness (default = Stuck Valve)');
    expect(text).toContain('Stuck Valve (default)');
  });
});
