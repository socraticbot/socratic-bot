import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const SKILL_SETUP = join(WEBAPP_ROOT, 'app/skill/SkillSetup.tsx');
const SKILL_PAGE = join(WEBAPP_ROOT, 'app/skill/page.tsx');

const CLI_INSTALL = 'npx skills add socraticbot/socratic-bot --skill socratic-skill';

const MODES = [
  'Everyday Socratic Tutor',
  'Steelman Arena',
  'Pre-mortem',
  'Bias Spotter',
  'Scout Check',
];

describe('/skill setup page', () => {
  it('exposes the three download links, CLI install, five modes, and Stuck Valve default', () => {
    const setup = readFileSync(SKILL_SETUP, 'utf8');
    const page = readFileSync(SKILL_PAGE, 'utf8');

    expect(page).toContain('SkillSetup');
    expect(setup).toContain('href="/skill/socratic-skill.zip"');
    expect(setup).toContain('url="/skill/chatgpt-custom-instructions.txt"');
    expect(setup).toContain('url="/skill/system-prompt.txt"');
    expect(setup).toContain('Download');

    expect(setup).toContain(CLI_INSTALL);

    for (const mode of MODES) {
      expect(setup).toContain(mode);
    }

    expect(setup).toContain('Stuck Valve');
    expect(setup).toMatch(/default\s+strictness is[\s\S]*Stuck Valve/);
  });
});
