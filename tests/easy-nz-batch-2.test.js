import test from 'node:test';
import assert from 'node:assert/strict';
import { EASY_NZ_QUESTIONS } from '../src/travel-data.js';
import { EASY_NZ_BATCH_2 } from '../src/questions-easy-nz-2.js';
import { QUESTIONS } from '../src/data.js';
import { matchAnswer, normaliseAnswer } from '../src/engine.js';

// Ignore words every NZ prompt shares, so the check compares what each question is about.
const common = new Set(['name', 'give', 'zealand', 'zealand s', 'with', 'from', 'that', 'which', 'month', 'their', 'native']);
const words = (text) => new Set(normaliseAnswer(text).split(' ').filter((word) => word.length > 3 && !common.has(word)));
const overlap = (a, b) => { const x = words(a); const y = words(b); let shared = 0; for (const w of x) if (y.has(w)) shared += 1; return shared / (x.size + y.size - shared); };

test('Easy NZ batch 2 adds 20 sourced questions after the earlier ones', () => {
  assert.equal(EASY_NZ_BATCH_2.length, 20);
  assert.deepEqual(EASY_NZ_QUESTIONS.slice(-20).map((q) => q.id), EASY_NZ_BATCH_2.map((q) => q.id));
  for (const q of EASY_NZ_BATCH_2) {
    assert.equal(q.country, 'nz'); assert.equal(q.difficulty, 'easy');
    assert.ok(q.id.startsWith('easy-nz-'), q.id);
    assert.notEqual(new URL(q.source).pathname, '/', `${q.id}: source must be a specific page`);
  }
  const perCategory = Map.groupBy(EASY_NZ_BATCH_2, (q) => q.category);
  assert.equal(perCategory.size, 7);
});

test('every Easy NZ batch 2 answer and alias scores as itself', () => {
  for (const q of EASY_NZ_BATCH_2) for (const a of q.answers) for (const text of [a.text, ...a.aliases]) {
    const result = matchAnswer(q, text);
    assert.equal(result.status, 'correct', `${q.id}: ${text}`);
    assert.equal(result.answer.id, a.id, `${q.id}: ${text}`);
  }
});

test('Easy NZ batch 2 prompts are not near-duplicates of other NZ prompts', () => {
  const others = [...EASY_NZ_QUESTIONS.filter((q) => !EASY_NZ_BATCH_2.includes(q)), ...QUESTIONS];
  for (const q of EASY_NZ_BATCH_2) for (const other of others) {
    assert.ok(overlap(q.prompt, other.prompt) < 0.5, `${q.id} looks like ${other.id}`);
  }
});
