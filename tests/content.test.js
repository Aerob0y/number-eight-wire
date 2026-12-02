import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, BANDS, QUESTIONS, ROUTES } from '../src/data.js';
import { normaliseAnswer, journeyForDate } from '../src/engine.js';

test('expanded bank covers every category with valid, unambiguous answer aliases', () => {
  assert.equal(QUESTIONS.length, 105);
  assert.equal(new Set(QUESTIONS.map(q=>q.prompt)).size,105);
  assert.equal(CATEGORIES.length, 7);
  assert.equal(new Set(CATEGORIES).size, 7);
  assert.deepEqual(BANDS.map(band => band.km), [10, 25, 40, 55, 75, 100]);
  assert.equal(new Set(QUESTIONS.map(question => question.id)).size, QUESTIONS.length);
  for (const category of CATEGORIES) {
    assert.equal(QUESTIONS.filter(question => question.category === category).length,15, category);
  }
  for (const question of QUESTIONS) {
    assert.ok(CATEGORIES.includes(question.category));
    assert.ok(question.prompt && question.scope && question.source, question.id);
    assert.ok(question.answers.length >= 5, question.id);
    assert.ok(new Set(question.answers.map(a => a.band)).size >= 3, `${question.id}: needs different answer rarity scores`);
    assert.ok(question.answers.some(a => a.band === 5), `${question.id}: needs a 100-km answer`);
    const aliases = new Map();
    const ids = new Set();
    for (const answer of question.answers) {
      assert.ok(!ids.has(answer.id), `${question.id}: duplicate answer ID`);
      ids.add(answer.id);
      assert.ok(Number.isInteger(answer.band) && answer.band >= 0 && answer.band < 6);
      assert.ok(answer.text && Array.isArray(answer.aliases));
      for (const name of [answer.text, ...answer.aliases]) {
        const key = normaliseAnswer(name);
        assert.ok(key);
        assert.ok(!aliases.has(key) || aliases.get(key) === answer.id, `${question.id}: ambiguous alias ${name}`);
        aliases.set(key, answer.id);
      }
    }
  }
});

test('routes have five ordered game-distance milestones', () => {
  assert.equal(ROUTES.length, 7);
  assert.equal(new Set(ROUTES.map(route => route.id)).size, 7);
  for (const route of ROUTES) {
    assert.ok(route.name);
    assert.deepEqual(route.landmarks.map(landmark => landmark.km), [0, 120, 280, 450, 700]);
    assert.ok(route.landmarks.every(landmark => landmark.name));
  }
});

test('every journey in a 90-day sample has seven distinct questions in category order', () => {
  for (let day = 0; day < 90; day++) {
    const date = new Date(Date.UTC(2026, 10, 30 + day)).toISOString().slice(0, 10);
    const journey = journeyForDate(date);
    assert.equal(journey.questions.length, 7);
    assert.equal(new Set(journey.questions.map(question => question.id)).size, 7);
    assert.deepEqual(journey.questions.map(question => question.category), CATEGORIES);
    assert.ok(ROUTES.some(route => route.id === journey.route.id));
    assert.deepEqual(journey, journeyForDate(date));
  }
});
