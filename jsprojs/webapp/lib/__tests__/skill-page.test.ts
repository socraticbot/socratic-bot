import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SkillPage, { metadata } from '@/app/skill/page';

const PUBLIC_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');

const html = renderToStaticMarkup(createElement(SkillPage));
const text = html
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x27;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ');

describe('/skill setup page', () => {
  it('renders the page heading and metadata', () => {
    expect(html).toMatch(/<h1[^>]*>socratic-skill<\/h1>/);
    expect(metadata.title).toContain('Skill');
  });

  it('links the three downloads to files that exist', () => {
    const downloads = [...html.matchAll(/<a\b[^>]*>/g)]
      .map((m) => m[0])
      .filter((tag) => /\sdownload(=|\s|>)/.test(tag))
      .map((tag) => tag.match(/href="([^"]+)"/)![1]);
    expect(downloads).toEqual([
      '/skill/socratic-skill.zip',
      '/skill/chatgpt-custom-instructions.txt',
      '/skill/system-prompt.txt',
    ]);
    for (const href of downloads) expect(existsSync(join(PUBLIC_DIR, href)), href).toBe(true);
  });

  it('shows the CLI install command', () => {
    expect(html).toMatch(/<code[^>]*>npx skills add socraticbot\/socratic-bot --skill socratic-skill<\/code>/);
  });

  it('lists the five modes', () => {
    const list = html.match(/<ul[^>]*>([\s\S]*?)<\/ul>/)![1];
    const modes = [...list.matchAll(/<li[^>]*><span[^>]*>([^<]+)<\/span>/g)].map((m) => m[1]);
    expect(modes).toEqual(['Everyday Socratic Tutor', 'Steelman Arena', 'Pre-mortem', 'Bias Spotter', 'Scout Check']);
  });

  it('explains the Stuck Valve default', () => {
    expect(text).toContain('The default strictness is Stuck Valve');
    expect(text).toContain('offers a brief nudge');
    expect(text).toContain('strict mode');
  });
});
