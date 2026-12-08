import test from 'node:test';
import assert from 'node:assert/strict';
import { lintQuestions, missingMacrons, shallowSource } from '../scripts/content-lint.mjs';
import { CONTENT_LINT_ALLOW } from '../scripts/content-lint-allow.mjs';
import { ALL_QUESTIONS } from '../scripts/content-bank.mjs';

const answer = (id, text, ...aliases) => ({ id, text, band: 0, aliases });
const good = (id, prompt, extra = {}) => ({
  id, category: 'Geography', prompt, scope: 'Use the official name.',
  source: 'https://www.linz.govt.nz/products-services/data/types-linz-data/nz-geographic-features',
  answers: [answer(`${id}-0`, 'Aoraki / Mount Cook', 'Aoraki'), answer(`${id}-1`, 'Mount Tasman', 'Tasman')],
  ...extra,
});
const rules = (questions, allow) => lintQuestions(questions, allow).problems.map((problem) => problem.rule);

test('the live question banks pass the content lint', () => {
  const { problems, stale } = lintQuestions(ALL_QUESTIONS, CONTENT_LINT_ALLOW);
  assert.deepEqual(problems.map((problem) => problem.message), []);
  assert.deepEqual(stale.map((entry) => `${entry.rule} ${entry.id}`), [], 'remove allow-list entries that no longer match');
  for (const entry of CONTENT_LINT_ALLOW) assert.ok(entry.reason && entry.reason.length > 10, `${entry.rule} ${entry.id} needs a reason`);
});

test('a clean fixture passes', () => {
  assert.deepEqual(rules([good('peaks', 'Name one of New Zealand’s two highest mountains.')]), []);
});

test('duplicate question IDs fail', () => {
  assert.deepEqual(rules([good('peaks', 'Name a tall mountain.'), good('peaks', 'Name a South Island river.')]), ['duplicate-id']);
});

test('duplicate and near-duplicate prompts fail', () => {
  assert.deepEqual(rules([good('a', 'Name a New Zealand mountain.'), good('b', 'Name a New-Zealand mountain!')]), ['duplicate-prompt']);
  assert.deepEqual(rules([good('a', 'Name one of the two highest mountains in New Zealand.'), good('b', 'Name one of the two highest mountains in all New Zealand.')]), ['near-duplicate-prompt']);
  // Same prompt for a different country is fine.
  assert.deepEqual(rules([good('a', 'Name a summer month.', { country: 'nz' }), good('b', 'Name a summer month.', { country: 'au' })]), []);
});

test('the same answer listed twice fails', () => {
  const question = good('peaks', 'Name a mountain.');
  question.answers.push(answer('peaks-2', 'mount tasman'));
  assert.deepEqual(rules([question]), ['duplicate-answer']);
});

test('an alias that matches another answer fails', () => {
  const question = good('peaks', 'Name a mountain.');
  question.answers[0].aliases.push('Tasman');
  assert.deepEqual(rules([question]), ['alias-collision']);
});

test('bare-domain and top-level sources fail', () => {
  assert.deepEqual(rules([good('peaks', 'Name a mountain.', { source: 'https://www.doc.govt.nz/' })]), ['shallow-source']);
  assert.equal(shallowSource('https://www.japan.travel/en/'), 'is a bare domain');
  assert.equal(shallowSource('https://www.govt.nz/browse/'), 'is a top-level page');
  assert.equal(shallowSource('not a url'), 'is not a valid URL');
  assert.equal(shallowSource('https://www.doc.govt.nz/nature/native-animals/birds/'), '');
});

test('common Māori words without macrons fail, but aliases may omit them', () => {
  const question = good('birds', 'Name a native parrot, such as the kakapo.', { scope: 'English or Maori names count.' });
  question.answers = [answer('birds-0', 'kaka', 'kaka bird'), answer('birds-1', 'kākāpō', 'kakapo')];
  assert.deepEqual(rules([question]), ['missing-macron', 'missing-macron', 'missing-macron']);
  assert.deepEqual(missingMacrons('Te Reo MAORI in Tamaki and Otautahi').map((found) => found.word), ['Māori', 'Tāmaki', 'Ōtautahi']);
  assert.deepEqual(missingMacrons('Māori, kākāpō, tūī, whānau, kākā and Ōtautahi; Kakapo-like birds'), [{ typed: 'Kakapo', word: 'kākāpō' }]);
});

test('allow-listed problems are skipped and unused entries are reported', () => {
  const question = good('peaks', 'Name a mountain.', { source: 'https://www.doc.govt.nz/' });
  const allow = [{ rule: 'shallow-source', id: 'peaks', reason: 'test' }, { rule: 'shallow-source', id: 'gone', reason: 'test' }];
  const result = lintQuestions([question], allow);
  assert.deepEqual(result.problems, []);
  assert.deepEqual(result.stale.map((entry) => entry.id), ['gone']);
});
