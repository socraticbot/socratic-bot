import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BASE_PROMPT } from '@/lib/tutor/prompt';
import { CRISIS_REPLIES } from '@/lib/tutor/safety';

const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REPO_ROOT = resolve(WEBAPP_ROOT, '../..');
const SKILL_MD = join(REPO_ROOT, 'skills/socratic-skill/SKILL.md');
const SAFETY_MD = join(REPO_ROOT, 'skills/socratic-skill/references/safety.md');
const SYNC_SCRIPT = join(WEBAPP_ROOT, 'scripts/sync-socratic-skill.mjs');

function section(text: string, begin: string, end: string): string {
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  expect(start).toBeGreaterThanOrEqual(0);
  expect(stop).toBeGreaterThan(start);
  return text.slice(start + begin.length, stop).trim();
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

  it('passes the sync --check script (markers + exports)', () => {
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

  it('declares the Agent Skills name and MIT license in frontmatter', () => {
    const skill = readFileSync(SKILL_MD, 'utf8');
    expect(skill.startsWith('---\n')).toBe(true);
    expect(skill).toMatch(/^name:\s*socratic-skill$/m);
    expect(skill).toMatch(/^license:\s*MIT$/m);
    expect(skill).toMatch(/^description:\s*>-/m);
  });
});
