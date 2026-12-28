#!/usr/bin/env node
// Loads the TypeScript eval runner with Vite, which ships with Vitest.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(createRequire(import.meta.url).resolve('vitest/package.json'));
const { runnerImport } = await import(pathToFileURL(require.resolve('vite')).href);

const { module } = await runnerImport(join(root, 'evals/run-skill-eval.ts'), {
  root,
  configFile: false,
  logLevel: 'error',
  resolve: { alias: { '@': root } },
});
process.exitCode = await module.main();
