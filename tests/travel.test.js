import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, getAnswerSuggestions, journeyForGame } from '../src/engine.js';
import { validGame } from '../src/save-validation.js';

test('v3 easy NZ games pin seven easy questions and a route', () => {
  const game = createGame('2026-12-02', { practice: true, destinationId: 'nz', difficulty: 'easy', seed: 7 });
  const journey = journeyForGame(game);
  assert.equal(game.version, 3);
  assert.equal(game.bankVersion, 3);
  assert.equal(game.questionIds.length, 7);
  assert.deepEqual(journey.questions.map((question) => question.id), game.questionIds);
  assert.ok(journey.questions.every((question) => question.country === 'nz' && question.difficulty === 'easy'));
  assert.ok(validGame(JSON.parse(JSON.stringify(game))));
  assert.throws(() => createGame('2026-02-30', { destinationId: 'nz', difficulty: 'easy', seed: 1 }), /calendar date/);
});

test('overseas games have a deterministic 3/4 or 4/3 NZ/destination split', () => {
  for (const destinationId of ['au', 'jp', 'uk']) {
    const game = createGame('2026-12-02', { practice: true, destinationId, difficulty: 'easy', seed: 19 });
    const questions = journeyForGame(game).questions;
    const nzCount = questions.filter((question) => question.country === 'nz').length;
    assert.ok(nzCount === 3 || nzCount === 4, `${destinationId}: ${nzCount}`);
    assert.equal(questions.filter((question) => question.country === destinationId).length, 7 - nzCount);
    assert.equal(new Set(game.questionIds).size, 7);
  }
});

test('a changed fresh-game seed changes the pinned journey while a saved pin wins', () => {
  const first = createGame('2026-12-02', { practice: true, destinationId: 'jp', difficulty: 'easy', seed: 1 });
  const second = createGame('2026-12-02', { practice: true, destinationId: 'jp', difficulty: 'easy', seed: 2 });
  assert.notDeepEqual(first.questionIds, second.questionIds);
  const restored = { ...first, seed: 999 };
  assert.deepEqual(journeyForGame(restored).questions.map((question) => question.id), first.questionIds);
  assert.equal(validGame({ ...first, questionIds: [...first.questionIds.slice(0, 6), 'not-a-question'] }), false);
  assert.equal(validGame({ ...first, questionIds: createGame('2026-12-02', { practice: true, destinationId: 'au', difficulty: 'easy', seed: 5 }).questionIds }), false);
});

test('challenge uses the existing bank for New Zealand questions and remains saveable', () => {
  const game = createGame('2026-12-02', { practice: true, destinationId: 'nz', difficulty: 'challenge', seed: 4 });
  assert.equal(journeyForGame(game).questions.length, 7);
  assert.ok(validGame(game));
});

test('fuzzy suggestions cover first-letter errors and transpositions, without short guesses', () => {
  const question = { answers: [{ id: 'a', text: 'Wellington', aliases: [], band: 0 }] };
  assert.deepEqual(getAnswerSuggestions(question, 'Bellington').map((answer) => answer.text), ['Wellington']);
  assert.deepEqual(getAnswerSuggestions(question, 'Wellingotn').map((answer) => answer.text), ['Wellington']);
  assert.deepEqual(getAnswerSuggestions(question, 'wel').map((answer) => answer.text), []);
});
