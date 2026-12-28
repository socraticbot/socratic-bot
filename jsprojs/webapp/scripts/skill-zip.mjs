/**
 * Minimal zip reader for the socratic-skill package checks.
 * Pure Node (no `unzip` binary needed), so the integrity checks run anywhere.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { inflateRawSync } from 'node:zlib';

/** Top-level folders in the skill directory that are never packaged. */
export const UNPACKAGED_DIRS = ['exports', 'evals'];

/** Relative paths (forward slashes) of every file that belongs in the zip. */
export function listSkillSourceFiles(skillDir) {
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      if (name === '.DS_Store') continue;
      if (dir === skillDir && UNPACKAGED_DIRS.includes(name)) continue;
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else out.push(relative(skillDir, full).split('\\').join('/'));
    }
  };
  walk(skillDir);
  return out.sort();
}

/**
 * Read every entry of a zip archive.
 * Returns a Map of entry name to contents; directory entries map to null.
 */
export function readZip(zipPath) {
  const buf = readFileSync(zipPath);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 0xffff); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd === -1) throw new Error(`${zipPath}: not a zip archive`);

  const count = buf.readUInt16LE(eocd + 10);
  let offset = buf.readUInt32LE(eocd + 16);
  const entries = new Map();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) throw new Error(`${zipPath}: corrupt central directory`);
    const method = buf.readUInt16LE(offset + 10);
    const compressedSize = buf.readUInt32LE(offset + 20);
    const nameLength = buf.readUInt16LE(offset + 28);
    const extraLength = buf.readUInt16LE(offset + 30);
    const commentLength = buf.readUInt16LE(offset + 32);
    const localOffset = buf.readUInt32LE(offset + 42);
    const name = buf.toString('utf8', offset + 46, offset + 46 + nameLength);
    offset += 46 + nameLength + extraLength + commentLength;

    if (entries.has(name)) throw new Error(`${zipPath}: duplicate entry ${name}`);
    if (name.endsWith('/')) {
      entries.set(name, null);
      continue;
    }
    const start = localOffset + 30 + buf.readUInt16LE(localOffset + 26) + buf.readUInt16LE(localOffset + 28);
    const data = buf.subarray(start, start + compressedSize);
    if (method === 0) entries.set(name, Buffer.from(data));
    else if (method === 8) entries.set(name, inflateRawSync(data));
    else throw new Error(`${zipPath}: unsupported compression method ${method} for ${name}`);
  }
  return entries;
}

/** Problems with a packaged skill zip compared with the source directory. */
export function zipIntegrityProblems(zipPath, skillDir, root = 'socratic-skill') {
  let entries;
  try {
    entries = readZip(zipPath);
  } catch (error) {
    return [error instanceof Error ? error.message : String(error)];
  }
  const problems = [];
  const prefix = `${root}/`;
  const expected = new Set(listSkillSourceFiles(skillDir).map((f) => `${prefix}${f}`));

  for (const [name, data] of entries) {
    if (!name.startsWith(prefix)) {
      problems.push(`${zipPath}: entry ${name} is outside ${prefix}`);
      continue;
    }
    const top = name.slice(prefix.length).split('/')[0];
    if (UNPACKAGED_DIRS.includes(top)) {
      problems.push(`${zipPath}: must not contain ${top}/ (found ${name})`);
      continue;
    }
    if (data === null) continue;
    if (!expected.has(name)) {
      problems.push(`${zipPath}: unexpected entry ${name}`);
      continue;
    }
    const source = readFileSync(join(skillDir, name.slice(prefix.length)));
    if (!source.equals(data)) problems.push(`${zipPath}: entry ${name} is stale`);
  }
  for (const name of expected) {
    if (!entries.get(name)) problems.push(`${zipPath}: missing entry ${name}`);
  }
  return problems;
}
