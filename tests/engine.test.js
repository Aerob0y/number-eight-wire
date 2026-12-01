import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateStreak, createGame, expireRound, journeyForDate, matchAnswer,
  nextRound, normaliseAnswer, nzDateKey, shareText, skipRound, startRound,
  submitAnswer, totalKm,
} from '../src/engine.js';

const matchingQuestion = {
  id: 'test',
  answers: [
    { id: 'north', text: 'Te Ika-a-Māui', aliases: ['North Island'], band: 0 },
    { id: 'south', text: 'Te Waipounamu', aliases: ['South Island'], band: 1 },
  ],
};

test('NZ dates use Pacific/Auckland including its daylight-saving boundary', () => {
  assert.equal(nzDateKey(Date.parse('2026-11-30T10:30:00Z')), '2026-11-30');
  assert.equal(nzDateKey(Date.parse('2026-11-30T11:30:00Z')), '2026-12-01');
  assert.equal(nzDateKey(Date.parse('2026-06-01T11:30:00Z')), '2026-06-01');
  assert.equal(nzDateKey(Date.parse('2026-06-01T12:30:00Z')), '2026-06-02');
});

test('daily journey is stable and contains one question from each category', () => {
  const first = journeyForDate('2026-12-01');
  assert.deepEqual(journeyForDate('2026-12-01'), first);
  assert.equal(first.questions.length, 7);
  assert.equal(new Set(first.questions.map((question) => question.category)).size, 7);
});

test('invalid calendar saves are rejected rather than silently normalised', () => {
  assert.throws(() => createGame('2026-02-30'), /calendar date/);
});

test('answer normalisation accepts macrons, punctuation, case and aliases', () => {
  assert.equal(normaliseAnswer('  Te Ika—a-Māui! '), 'te ika a maui');
  assert.equal(matchAnswer(matchingQuestion, 'te ika a maui').status, 'correct');
  assert.equal(matchAnswer(matchingQuestion, 'NORTH island').status, 'correct');
  assert.equal(matchAnswer(matchingQuestion, 'Te Ika a Mauu').status, 'suggestion');
  assert.equal(matchAnswer(matchingQuestion, 'south').status, 'incorrect');
});

test('ambiguous aliases cannot silently select an answer', () => {
  const question = { id: 'people', answers: [
    { id: 'one', text: 'Alex Smith', aliases: ['Smith'], band: 0 },
    { id: 'two', text: 'Aroha Smith', aliases: ['Smith'], band: 1 },
  ] };
  const result = matchAnswer(question, 'Smith');
  assert.equal(result.status, 'suggestion');
  assert.equal(result.answers.length, 2);
});

test('correct answers score once and a late/repeated submission cannot duplicate a result', () => {
  let game = startRound(createGame('2026-12-01'), 1_000);
  const question = journeyForDate(game.date).questions[0];
  game = submitAnswer(game, question.answers[0].text, 1_001).game;
  assert.equal(game.phase, 'feedback');
  assert.equal(game.results.length, 1);
  assert.equal(totalKm(game), game.results[0].km);
  const again = submitAnswer(game, question.answers[0].text, 1_002);
  assert.equal(again.game, game);
  assert.equal(again.game.results.length, 1);
});

test('absolute deadlines expire a round and never award a late correct answer', () => {
  let game = startRound(createGame('2026-12-01'), 50_000);
  const question = journeyForDate(game.date).questions[0];
  const late = submitAnswer(game, question.answers[0].text, 75_000);
  game = late.game;
  assert.equal(late.match.status, 'expired');
  assert.equal(game.results.length, 1);
  assert.equal(game.results[0].km, 0);
  assert.equal(game.results[0].timedOut, true);
  assert.equal(expireRound(game, 90_000), game);
});

test('next round starts a new timed question and the final round completes', () => {
  let game = startRound(createGame('2026-12-01'), 100);
  game = skipRound(game);
  game = nextRound(game, 200);
  assert.equal(game.index, 1);
  assert.equal(game.phase, 'question');
  assert.equal(game.deadline, 25_200);
  while (game.phase === 'question' || game.phase === 'feedback') {
    if (game.phase === 'question') game = skipRound(game);
    else game = nextRound(game, 300);
  }
  assert.equal(game.phase, 'complete');
  assert.equal(game.results.length, 7);
});

test('streaks must be consecutive through today and sharing reveals no answers', () => {
  assert.equal(calculateStreak(['2026-11-29', '2026-11-30', '2026-12-01'], '2026-12-01'), 3);
  assert.equal(calculateStreak(['2026-11-29', '2026-12-01'], '2026-12-01'), 1);
  assert.equal(calculateStreak(['2026-11-29', '2026-11-30'], '2026-12-01'), 2);
  const game = { date: '2026-12-01', practice: true, timed: false, results: [{ band: 0, km: 10, timedOut: false, answerText: 'secret answer' }] };
  assert.match(shareText(game), /10\/700 km/);
  assert.match(shareText(game), /Practice · Timer off/);
  assert.doesNotMatch(shareText(game), /secret answer/);
});
