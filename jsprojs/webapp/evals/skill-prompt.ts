import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const WEBAPP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const SKILL_DIR = resolve(WEBAPP_ROOT, '../../skills/socratic-skill');

/**
 * The system prompt under test. Defaults to SKILL.md plus the references an
 * agent would load. examples.md is left out so the model is not handed the
 * transcripts that several scenarios resemble.
 */
export function loadEvalPrompt(kind: string = 'skill'): string {
  if (kind === 'system-prompt') return readFileSync(join(SKILL_DIR, 'exports/system-prompt.txt'), 'utf8');
  if (kind === 'chatgpt') return readFileSync(join(SKILL_DIR, 'exports/chatgpt-custom-instructions.txt'), 'utf8');
  if (kind !== 'skill') throw new Error(`Unknown EVAL_PROMPT "${kind}". Use skill, system-prompt, or chatgpt.`);

  const skill = readFileSync(join(SKILL_DIR, 'SKILL.md'), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  const references = ['safety.md', 'modes.md', 'moves.md', 'elements-of-thought.md'].map(
    (file) => `<!-- references/${file} -->\n${readFileSync(join(SKILL_DIR, 'references', file), 'utf8')}`,
  );
  return [skill, ...references].join('\n\n');
}
