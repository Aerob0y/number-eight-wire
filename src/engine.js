import { BANDS, CATEGORIES, QUESTIONS, ROUTES } from './data.js';
import { DESTINATIONS, EASY_NZ_QUESTIONS, TRAVEL_QUESTIONS } from './travel-data.js';

const ROUND_MS = 25_000;
const LAUNCH_DATE = '2026-11-30';

export function nzDateKey(now = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Pacific/Auckland', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(now));
  const values = Object.fromEntries(parts.filter(({ type }) => type !== 'literal').map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function dayNumber(dateKey) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) throw new TypeError('dateKey must be YYYY-MM-DD');
  const time = Date.parse(`${dateKey}T00:00:00Z`);
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== dateKey) throw new TypeError('dateKey must be a valid calendar date');
  return Math.floor(time / 86_400_000);
}
function modulo(value, length) { return ((value % length) + length) % length; }
function hash(value) {
  let result = 2166136261;
  for (const character of String(value)) { result ^= character.charCodeAt(0); result = Math.imul(result, 16777619); }
  return result >>> 0;
}
function seededPicker(seed) {
  let state = hash(seed) || 1;
  return () => { state = Math.imul(1664525, state) + 1013904223 >>> 0; return state / 0x100000000; };
}
function sampleUnique(items, count, random) {
  if (items.length < count) throw new Error(`Question bank needs at least ${count} questions`);
  const pool = [...items]; const selected = [];
  while (selected.length < count) selected.push(pool.splice(Math.floor(random() * pool.length), 1)[0]);
  return selected;
}
function categoryQuestions(category, bankVersion) { return QUESTIONS.filter((question) => question.category === category && (bankVersion !== 1 || !/^[ab]-/.test(question.id))); }

/** Deterministic daily rotation: exactly one question from each fixed category. */
export function journeyForDate(dateKey, bankVersion = dateKey <= '2026-12-01' ? 1 : 2) {
  const offset = dayNumber(dateKey) - dayNumber(LAUNCH_DATE);
  if (!Array.isArray(CATEGORIES) || CATEGORIES.length !== 7) throw new Error('The question data must define exactly seven categories');
  const questions = CATEGORIES.map((category, index) => {
    const available = categoryQuestions(category, bankVersion);
    if (!available.length) throw new Error(`No questions supplied for ${category}`);
    return available[modulo(offset + index, available.length)];
  });
  if (!ROUTES.length) throw new Error('At least one route is required');
  const route = ROUTES[modulo(offset, ROUTES.length)];
  return { id: `${dateKey}-${route.id}`, date: dateKey, questions, route };
}

function allV3Questions() { return [...QUESTIONS, ...EASY_NZ_QUESTIONS, ...TRAVEL_QUESTIONS]; }
function destinationById(destinationId) {
  const destination = DESTINATIONS.find((item) => item.id === destinationId);
  if (!destination) throw new Error(`Unknown destination ${destinationId}`);
  return destination;
}
function v3Id(date, destinationId, difficulty, seed, routeId) { return `v3-${date}-${destinationId}-${difficulty}-${seed}-${routeId}`; }
function v3Selection(date, destinationId, difficulty, seed) {
  const random = seededPicker(`${date}:${destinationId}:${difficulty}:${seed}`);
  const nzPool = difficulty === 'challenge' ? QUESTIONS : EASY_NZ_QUESTIONS;
  if (destinationId === 'nz') return sampleUnique(nzPool, 7, random);
  const localPool = TRAVEL_QUESTIONS.filter((question) => question.country === destinationId);
  if (!localPool.length) throw new Error(`No questions supplied for ${destinationId}`);
  const nzCount = hash(`${date}:${destinationId}:${seed}`) % 2 ? 4 : 3;
  const nz = sampleUnique(nzPool, nzCount, random);
  const local = sampleUnique(localPool, 7 - nzCount, random);
  const output = [];
  while (nz.length || local.length) {
    if (nz.length) output.push(nz.shift());
    if (local.length) output.push(local.shift());
  }
  return output;
}

/**
 * Daily schedule eras. Each era fixes its start date and how many Easy NZ questions
 * (taken in EASY_NZ_QUESTIONS order) it draws from, so days that have already passed
 * never change. To add questions: append them to the END of EASY_NZ_QUESTIONS and add
 * a new era starting on a future date with the new pool size. Dates before the first
 * era keep the original seeded random selection.
 */
export const DAILY_SCHEDULE = Object.freeze([
  Object.freeze({ from: '2026-12-09', poolSize: 14 }),
]);
const DAILY_SCHEDULE_VERSION = 1;
const dailyCache = new Map();

/**
 * Least-recently-used walk through the pool: each day takes the seven questions that
 * were used longest ago (never-used first), breaking ties with a date-seeded order.
 * With n questions, no question repeats within floor(n / 7) consecutive days.
 */
export function dailyQuestionsForDate(dateKey, { schedule = DAILY_SCHEDULE, questions = EASY_NZ_QUESTIONS } = {}) {
  const target = dayNumber(dateKey);
  const cacheable = schedule === DAILY_SCHEDULE && questions === EASY_NZ_QUESTIONS;
  if (cacheable && dailyCache.has(dateKey)) return dailyCache.get(dateKey);
  const eras = schedule.map((era) => ({ ...era, start: dayNumber(era.from) }));
  if (target < eras[0].start) return null;
  const lastUsed = new Map();
  let selected = null;
  for (let eraIndex = 0; eraIndex < eras.length && eras[eraIndex].start <= target; eraIndex += 1) {
    const era = eras[eraIndex];
    if (era.poolSize < 7 || era.poolSize > questions.length) throw new Error(`Daily schedule from ${era.from} needs 7 to ${questions.length} questions`);
    const pool = questions.slice(0, era.poolSize);
    const end = eraIndex + 1 < eras.length ? Math.min(eras[eraIndex + 1].start - 1, target) : target;
    for (let day = era.start; day <= end; day += 1) {
      const key = new Date(day * 86_400_000).toISOString().slice(0, 10);
      const order = (question) => hash(`daily:${key}:${question.id}`);
      const ranked = [...pool].sort((a, b) => (lastUsed.get(a.id) ?? -Infinity) - (lastUsed.get(b.id) ?? -Infinity) || order(a) - order(b) || (a.id < b.id ? -1 : 1));
      selected = ranked.slice(0, 7);
      for (const question of selected) lastUsed.set(question.id, day);
    }
  }
  if (!cacheable) return selected;
  if (dailyCache.size > 400) dailyCache.clear();
  dailyCache.set(dateKey, selected);
  return selected;
}
function dailySelection(date) { return dailyQuestionsForDate(date) ?? v3Selection(date, 'nz', 'easy', 0); }

/** Resolve the pinned v3 question IDs; legacy games retain their historical rotation. */
export function journeyForGame(game) {
  if (game.bankVersion !== 3) return journeyForDate(game.date, game.bankVersion ?? 1);
  dayNumber(game.date);
  const destination = destinationById(game.destinationId);
  const byId = new Map(allV3Questions().map((question) => [question.id, question]));
  // Saves pin their question IDs; only a save without them falls back to recomputing.
  const ids = game.questionIds ?? (game.dailySchedule ? dailySelection(game.date) : v3Selection(game.date, game.destinationId, game.difficulty, game.seed)).map((question) => question.id);
  if (!Array.isArray(ids) || ids.length !== 7 || new Set(ids).size !== 7) throw new Error('Invalid pinned question IDs');
  const questions = ids.map((id) => byId.get(id));
  if (questions.some((question) => !question)) throw new Error('Pinned question is unavailable');
  const countryOf = (question) => question.country ?? 'nz';
  const nzQuestions = questions.filter((question) => countryOf(question) === 'nz');
  if (game.destinationId === 'nz') {
    if (nzQuestions.length !== 7) throw new Error('Pinned questions do not match destination');
  } else if (!([3, 4].includes(nzQuestions.length) && questions.filter((question) => countryOf(question) === game.destinationId).length === 7 - nzQuestions.length)) {
    throw new Error('Pinned questions do not match destination mix');
  }
  if (game.difficulty === 'easy' && !nzQuestions.every((question) => question.difficulty === 'easy')) throw new Error('Pinned questions do not match difficulty');
  if (game.difficulty === 'challenge' && !nzQuestions.every((question) => QUESTIONS.some((candidate) => candidate.id === question.id))) throw new Error('Pinned questions do not match difficulty');
  return { id: v3Id(game.date, game.destinationId, game.difficulty, game.seed, destination.route.id), date: game.date, questions, route: destination.route, destination };
}

/** Case-, macron-, punctuation-, and whitespace-insensitive answer key. */
export function normaliseAnswer(text) {
  return String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('en-NZ')
    .replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

function levenshtein(left, right) {
  let prior = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= right.length; j += 1) current[j] = Math.min(current[j - 1] + 1, prior[j] + 1, prior[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1));
    prior = current;
  }
  return prior[right.length];
}
function damerauLevenshtein(left, right) {
  const matrix = Array.from({ length: left.length + 1 }, (_, row) => Array.from({ length: right.length + 1 }, (_, column) => row ? (column ? 0 : row) : column));
  for (let i = 1; i <= left.length; i += 1) for (let j = 1; j <= right.length; j += 1) {
    matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1);
  }
  return matrix[left.length][right.length];
}
function isNearMatch(input, candidate) {
  if (input.length < 4 || candidate.length < 4) return false;
  const maxDistance = Math.max(input.length, candidate.length) >= 8 ? 2 : 1;
  return Math.abs(input.length - candidate.length) <= maxDistance && damerauLevenshtein(input, candidate) <= maxDistance;
}

/** Conservative, confirmation-only spelling suggestions; never more than three. */
export function getAnswerSuggestions(question, text) {
  if (String(text ?? '').length > 160) return [];
  const input = normaliseAnswer(text);
  if (input.length < 4) return [];
  const candidates = [];
  for (const answer of question.answers) {
    const distance = Math.min(...[answer.text, ...(answer.aliases ?? [])].map((candidate) => {
      const key = normaliseAnswer(candidate);
      return isNearMatch(input, key) ? damerauLevenshtein(input, key) : Infinity;
    }));
    if (Number.isFinite(distance)) candidates.push({ answer, distance });
  }
  return candidates.sort((a, b) => a.distance - b.distance || a.answer.text.localeCompare(b.answer.text)).slice(0, 3).map(({ answer }) => answer);
}

/** Exact aliases score. Approximate candidates always require a confirming submission. */
export function matchAnswer(question, text) {
  if (String(text ?? '').length > 160) return { status: 'incorrect' };
  const input = normaliseAnswer(text);
  if (!input) return { status: 'incorrect' };
  const exact = [];
  for (const answer of question.answers) {
    const keys = [answer.text, ...(answer.aliases ?? [])].map(normaliseAnswer);
    if (keys.includes(input)) exact.push(answer);
  }
  // A shared surname or alias is never enough to choose a person silently.
  if (exact.length === 1) return { status: 'correct', answer: exact[0] };
  if (exact.length > 1) return { status: 'suggestion', answers: exact };
  const suggestions = getAnswerSuggestions(question, text);
  return suggestions.length ? { status: 'suggestion', answers: suggestions } : { status: 'incorrect' };
}

export function createGame(dateKey, options = {}) {
  const { practice = false, timed = true, now = Date.now(), destinationId = 'nz', difficulty = 'easy', seed = 0, daily = false } = options;
  const date = dateKey || nzDateKey(now);
  dayNumber(date);
  const usesTravelBank = ['destinationId', 'difficulty', 'seed', 'daily'].some((key) => Object.hasOwn(options, key));
  if (usesTravelBank) {
    if (!Number.isSafeInteger(seed) || seed < 0) throw new TypeError('seed must be a non-negative integer');
    if (!['easy', 'challenge'].includes(difficulty)) throw new TypeError('difficulty must be easy or challenge');
    const destination = destinationById(destinationId);
    const useDaily = Boolean(daily) && !practice;
    if (useDaily && (destinationId !== 'nz' || difficulty !== 'easy' || seed !== 0)) throw new TypeError('The daily journey is Easy New Zealand with seed 0');
    const questions = useDaily ? dailySelection(date) : v3Selection(date, destinationId, difficulty, seed);
    return {
      version: 3, bankVersion: 3, date, journeyId: v3Id(date, destinationId, difficulty, seed, destination.route.id),
      practice: Boolean(practice), timed: Boolean(timed), destinationId, difficulty, seed,
      ...(useDaily ? { dailySchedule: DAILY_SCHEDULE_VERSION } : {}),
      questionIds: questions.map((question) => question.id), phase: 'ready', index: 0, deadline: null, results: [],
    };
  }
  const bankVersion = practice || date > '2026-12-01' ? 2 : 1;
  const journey = journeyForDate(date, bankVersion);
  return { version: 1, bankVersion, date: journey.date, journeyId: journey.id, practice: Boolean(practice), timed: Boolean(timed), phase: 'ready', index: 0, deadline: null, results: [] };
}

export function startRound(game, now = Date.now()) {
  return game.phase === 'ready' ? { ...game, phase: 'question', deadline: game.timed ? now + ROUND_MS : null } : game;
}

function unansweredResult(question, extra = {}) {
  return { questionId: question.id, answerId: null, answerText: null, band: null, km: 0, timedOut: true, ...extra };
}
function resultFor(question, answer) {
  const band = BANDS[answer.band];
  if (!band) throw new Error(`Unknown band ${answer.band} on answer ${answer.id}`);
  return { questionId: question.id, answerId: answer.id, answerText: answer.text, band: answer.band, km: band.km, timedOut: false };
}
function activeQuestion(game) { return journeyForGame(game).questions[game.index]; }

export function expireRound(game, now = Date.now()) {
  if (game.phase !== 'question' || !game.timed || now < game.deadline) return game;
  return { ...game, phase: 'feedback', deadline: null, results: [...game.results, unansweredResult(activeQuestion(game))] };
}

/** Explicitly leave a round. This is primarily needed when the accessible timer is off. */
export function skipRound(game, now = Date.now()) {
  if (game.phase !== 'question') return game;
  return { ...game, phase: 'feedback', deadline: null, results: [...game.results, unansweredResult(activeQuestion(game), { skipped: true })] };
}

export function submitAnswer(game, text, now = Date.now()) {
  const expired = expireRound(game, now);
  if (expired !== game) return { game: expired, match: { status: 'expired' } };
  if (game.phase !== 'question') return { game, match: { status: 'inactive' } };
  const question = activeQuestion(game);
  const match = matchAnswer(question, text);
  if (match.status !== 'correct') return { game, match };
  return { game: { ...game, phase: 'feedback', deadline: null, results: [...game.results, resultFor(question, match.answer)] }, match };
}

export function nextRound(game, now = Date.now()) {
  if (game.phase !== 'feedback') return game;
  if (game.index + 1 >= journeyForGame(game).questions.length) return { ...game, phase: 'complete', deadline: null };
  return { ...game, index: game.index + 1, phase: 'question', deadline: game.timed ? now + ROUND_MS : null };
}

export function totalKm(game) { return game.results.reduce((sum, result) => sum + (Number(result.km) || 0), 0); }
export const SITE_URL = 'https://aerob0y.github.io/number-eight-wire/';
function shareDate(dateKey) {
  return new Intl.DateTimeFormat('en-NZ', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${dateKey}T00:00:00Z`)).replace(/,/g, '');
}
/** Spoiler-free result: one wildlife mark per round (⬜ for none), total km, furthest stop and the link. Never answers. */
export function shareText(game, { url = SITE_URL } = {}) {
  const km = totalKm(game);
  const marks = game.results.map((result) => result.skipped || result.timedOut || !result.km ? '⬜' : (BANDS[result.band]?.emoji ?? '⬜')).join('');
  const destination = game.destinationId && game.destinationId !== 'nz' ? DESTINATIONS.find((item) => item.id === game.destinationId)?.name : null;
  // Practice games borrow a neighbouring day's questions, so only the daily shows its date.
  const heading = ['Number Eight Wire', game.practice ? 'Practice' : shareDate(game.date), destination, !game.timed && 'Timer off'].filter(Boolean).join(' · ');
  let stops = [];
  try { stops = journeyForGame(game).route.landmarks; } catch { /* partial or legacy record: skip the landmark line */ }
  const reached = stops.filter((stop) => km >= stop.km).at(-1);
  const progress = !reached ? null : km >= 700 ? `Made it all the way to ${reached.name}! 🏁` : reached.km === 0 ? `Set off from ${reached.name}` : `Reached ${reached.name} 🚐`;
  return [heading, `${marks} ${km}/700 km`, progress, url].filter(Boolean).join('\n');
}

/** Count consecutive completed NZ calendar dates ending today. */
export function calculateStreak(completedDates, today) {
  const completed = new Set(completedDates);
  let cursor = dayNumber(today);
  // Before today's trip is complete, keep yesterday's live streak visible.
  if (!completed.has(today)) cursor -= 1;
  let streak = 0;
  while (completed.has(new Date(cursor * 86_400_000).toISOString().slice(0, 10))) { streak += 1; cursor -= 1; }
  return streak;
}
