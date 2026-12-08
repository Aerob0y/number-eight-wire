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
  assert.match(shareText(game), /^Number Eight Wire · Practice · Timer off\n/);
  assert.doesNotMatch(shareText(game), /secret answer/);
});

import { DAILY_SCHEDULE, dailyQuestionsForDate, journeyForGame } from '../src/engine.js';
import { EASY_NZ_QUESTIONS } from '../src/travel-data.js';
import { validGame } from '../src/save-validation.js';

const addDays = (dateKey, days) => new Date(Date.parse(`${dateKey}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
const dailyIds = (dateKey) => createGame(dateKey, { daily: true, destinationId: 'nz', difficulty: 'easy', seed: 0 }).questionIds;

test('daily schedule eras start in order and fit the current Easy NZ pool', () => {
  for (let index = 1; index < DAILY_SCHEDULE.length; index += 1) {
    assert.ok(DAILY_SCHEDULE[index].from > DAILY_SCHEDULE[index - 1].from, 'era start dates must increase');
    assert.ok(DAILY_SCHEDULE[index].poolSize >= DAILY_SCHEDULE[index - 1].poolSize, 'eras must not shrink the pool');
  }
  // Questions beyond the latest era's poolSize stay out of the daily until a new era is added.
  assert.ok(DAILY_SCHEDULE.at(-1).poolSize <= EASY_NZ_QUESTIONS.length);
  assert.ok(DAILY_SCHEDULE.every((era) => era.poolSize >= 7));
});

test('daily questions never repeat within floor(pool / 7) consecutive days', () => {
  const start = DAILY_SCHEDULE[0].from;
  const window = Math.floor(DAILY_SCHEDULE[0].poolSize / 7);
  const days = Array.from({ length: 120 }, (_, offset) => dailyIds(addDays(start, offset)));
  for (const ids of days) {
    assert.equal(ids.length, 7);
    assert.equal(new Set(ids).size, 7);
  }
  for (let offset = 0; offset + window <= days.length; offset += 1) {
    const ids = days.slice(offset, offset + window).flat();
    assert.equal(new Set(ids).size, ids.length, `repeat within ${window} days from ${addDays(start, offset)}`);
  }
  // Every question in the pool is used before any is used a second time.
  const firstCycle = days.slice(0, window).flat();
  assert.equal(new Set(firstCycle).size, Math.min(firstCycle.length, DAILY_SCHEDULE[0].poolSize));
});

test('the same date always returns the same daily questions', () => {
  const date = addDays(DAILY_SCHEDULE[0].from, 37);
  assert.deepEqual(dailyIds(date), dailyIds(date));
  assert.deepEqual(dailyQuestionsForDate(date).map((question) => question.id), dailyIds(date));
});

test('daily games differ from practice games with the same settings', () => {
  const date = addDays(DAILY_SCHEDULE[0].from, 3);
  const daily = createGame(date, { daily: true, destinationId: 'nz', difficulty: 'easy', seed: 0 });
  const practice = createGame(date, { practice: true, daily: true, destinationId: 'nz', difficulty: 'easy', seed: 0 });
  assert.equal(daily.dailySchedule, 1);
  assert.equal(practice.dailySchedule, undefined);
  assert.throws(() => createGame(date, { daily: true, destinationId: 'au', difficulty: 'easy', seed: 0 }), /daily journey/);
});

test('days before the schedule keep the original selection and old saves still load', () => {
  const before = addDays(DAILY_SCHEDULE[0].from, -1);
  assert.equal(dailyQuestionsForDate(before), null);
  const legacyDaily = createGame(before, { destinationId: 'nz', difficulty: 'easy', seed: 0 });
  assert.deepEqual(dailyIds(before), legacyDaily.questionIds);
  // A save pinned under the old random selection keeps its questions even on a scheduled date.
  const scheduledDate = DAILY_SCHEDULE[0].from;
  const oldStyle = createGame(scheduledDate, { destinationId: 'nz', difficulty: 'easy', seed: 0 });
  assert.equal(validGame(oldStyle), true);
  assert.deepEqual(journeyForGame(oldStyle).questions.map((question) => question.id), oldStyle.questionIds);
  // v1/v2 saves still resolve through the historical rotation.
  assert.equal(validGame(createGame('2026-12-01')), true);
  assert.equal(validGame(createGame('2026-12-05')), true);
  const daily = createGame(scheduledDate, { daily: true, destinationId: 'nz', difficulty: 'easy', seed: 0 });
  assert.equal(validGame(daily), true);
  const { questionIds, ...unpinned } = daily;
  assert.deepEqual(journeyForGame(unpinned).questions.map((question) => question.id), questionIds);
});

test('adding questions in a later era does not change days that have already passed', () => {
  const start = DAILY_SCHEDULE[0].from;
  const base = EASY_NZ_QUESTIONS.slice(0, DAILY_SCHEDULE[0].poolSize);
  const extra = Array.from({ length: 20 }, (_, index) => ({ id: `extra-${index}`, difficulty: 'easy' }));
  const questions = [...base, ...extra];
  const before = [{ from: start, poolSize: base.length }];
  const later = addDays(start, 30);
  const after = [...before, { from: later, poolSize: questions.length }];
  const ids = (date, schedule) => dailyQuestionsForDate(date, { schedule, questions }).map((question) => question.id);
  for (let offset = 0; offset < 30; offset += 1) assert.deepEqual(ids(addDays(start, offset), after), ids(addDays(start, offset), before));
  // New questions come up first, and the bigger pool lengthens the no-repeat window.
  const firstNewDay = ids(later, after);
  assert.ok(firstNewDay.every((id) => id.startsWith('extra-')));
  const window = Math.floor(questions.length / 7);
  const days = Array.from({ length: 60 }, (_, offset) => ids(addDays(later, offset), after));
  for (let offset = 0; offset + window <= days.length; offset += 1) {
    const used = days.slice(offset, offset + window).flat();
    assert.equal(new Set(used).size, used.length);
  }
});

test('share text is spoiler-free, fits one message and marks every round', () => {
  let game = startRound(createGame('2026-12-12', { daily: true }), 0);
  const journey = journeyForGame(game);
  // Rarest answer, a wrong guess then skip, a timeout, then the commonest answers.
  game = submitAnswer(game, journey.questions[0].answers.find((a) => a.band === 5).text, 1).game; game = nextRound(game, 2);
  game = skipRound(game); game = nextRound(game, 3);
  game = expireRound(game, game.deadline + 1); game = nextRound(game, game.deadline);
  while (game.phase !== 'complete') {
    if (game.phase === 'question') { const q = journeyForGame(game).questions[game.index]; game = submitAnswer(game, q.answers[0].text, 10).game; }
    else game = nextRound(game, 10);
  }
  const text = shareText(game);
  const lines = text.split('\n');
  assert.equal(lines[0], 'Number Eight Wire · Sat 12 Dec 2026');
  assert.match(lines[1], new RegExp(`^\\S.* ${totalKm(game)}/700 km$`));
  const marks = [...new Intl.Segmenter().segment(lines[1].split(' ')[0])].map((s) => s.segment);
  assert.equal(marks.length, 7);
  assert.equal(marks[0], '🦎');
  assert.deepEqual(marks.slice(1, 3), ['⬜', '⬜']);
  assert.match(text, /\n(Reached|Set off from|Made it all the way to) /);
  assert.equal(lines.at(-1), 'https://aerob0y.github.io/number-eight-wire/');
  assert.ok(text.length <= 280, `${text.length} characters`);
  for (const question of journey.questions) for (const answer of question.answers) assert.ok(!text.includes(answer.text) || journey.route.landmarks.some((stop) => stop.name.includes(answer.text)), answer.text);
  const overseas = { ...game, practice: true, destinationId: 'jp', questionIds: undefined, results: [] };
  assert.match(shareText(overseas, { url: 'https://example.test/' }), /^Number Eight Wire · Practice · Japan\n 0\/700 km\n(Set off from Tokyo\n)?https:\/\/example\.test\/$/);
});
