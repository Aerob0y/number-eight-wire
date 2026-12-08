import test from 'node:test';
import assert from 'node:assert/strict';
import { EASY_NZ_QUESTIONS,TRAVEL_QUESTIONS,DESTINATIONS } from '../src/travel-data.js';
import { CATEGORIES } from '../src/data.js';
import { normaliseAnswer } from '../src/engine.js';
import { routeProgress,routeGeometry } from '../src/journey-map.js';
test('introductory bank has 76 scoped questions with unambiguous aliases',()=>{
 const questions=[...EASY_NZ_QUESTIONS,...TRAVEL_QUESTIONS];assert.equal(questions.length,76);assert.equal(new Set(questions.map(q=>q.id)).size,76);
 assert.equal(questions.filter(q=>q.country==='nz').length,34);
 for(const c of ['au','jp','uk'])assert.equal(questions.filter(q=>q.country===c).length,14);
 for(const c of ['au','jp','uk','nz']){const prompts=questions.filter(q=>q.country===c).map(q=>normaliseAnswer(q.prompt));assert.equal(new Set(prompts).size,prompts.length,`${c}: duplicate prompt`);}
 for(const q of EASY_NZ_QUESTIONS.slice(14)){assert.notEqual(new URL(q.source).pathname,'/',`${q.id}: source must be a specific page`);assert.equal(q.difficulty,'easy');}
 for(const q of questions){assert.ok(CATEGORIES.includes(q.category),q.id);assert.ok(q.prompt&&q.scope);assert.ok(new URL(q.source).protocol.startsWith('http'));assert.ok(q.answers.length>=2);assert.ok(q.answers.some(a=>a.band===5));const seen=new Map();for(const a of q.answers){assert.ok(a.band>=0&&a.band<=5);for(const alias of [a.text,...a.aliases]){const n=normaliseAnswer(alias);assert.ok(n);assert.ok(!seen.has(n)||seen.get(n)===a.id,`${q.id} ${alias}`);seen.set(n,a.id);}}}
});
test('foreign and NZ travel routes hit all five stops at their score thresholds',()=>{
 for(const d of DESTINATIONS){const legs=routeGeometry(d.route);for(let i=0;i<5;i++){const expected=i===4?legs[3].at(-1):legs[i][0];const actual=routeProgress(d.route,[0,120,280,450,700][i]).point;assert.ok(Math.hypot(expected.x-actual.x,expected.y-actual.y)<1e-8);}}
});
