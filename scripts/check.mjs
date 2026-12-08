import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const ignored = new Set(['.git', 'dist', 'node_modules']);

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await filesIn(target));
    else if (entry.isFile() && /\.(?:js|mjs)$/.test(entry.name)) files.push(target);
  }
  return files;
}

function syntaxCheck(file) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--check', file], { stdio: 'inherit' });
    child.on('error', reject);
    child.on('exit', (code) => code === 0 ? resolve() : reject(new Error(`Syntax check failed: ${path.relative(root, file)}`)));
  });
}

const files = await filesIn(root);
for (const file of files) await syntaxCheck(file);
console.log(`Syntax checked ${files.length} JavaScript files.`);

const { ALL_QUESTIONS } = await import('./content-bank.mjs');
const { lintQuestions } = await import('./content-lint.mjs');
const { CONTENT_LINT_ALLOW } = await import('./content-lint-allow.mjs');
const lint = lintQuestions(ALL_QUESTIONS, CONTENT_LINT_ALLOW);
for (const entry of lint.stale) console.warn(`Content lint: allow-list entry no longer needed: ${entry.rule} ${entry.id}`);
if (lint.problems.length) {
  for (const problem of lint.problems) console.error(`Content lint [${problem.rule}] ${problem.message}`);
  console.error(`Content lint found ${lint.problems.length} problem(s). Fix them, or add them to scripts/content-lint-allow.mjs with a reason.`);
  process.exit(1);
}
console.log(`Content lint passed for ${ALL_QUESTIONS.length} questions (${CONTENT_LINT_ALLOW.length - lint.stale.length} allow-listed).`);
