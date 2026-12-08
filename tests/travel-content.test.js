import test from 'node:test';
import assert from 'node:assert/strict';
import { EASY_NZ_QUESTIONS,TRAVEL_QUESTIONS,DESTINATIONS } from '../src/travel-data.js';
import { CATEGORIES } from '../src/data.js';
import { normaliseAnswer } from '../src/engine.js';
import { routeProgress,routeGeometry } from '../src/journey-map.js';
import { TRAVEL_QUESTIONS_2 } from '../src/questions-travel-2.js';
test('introductory bank has 86 scoped questions with unambiguous aliases',()=>{
 const questions=[...EASY_NZ_QUESTIONS,...TRAVEL_QUESTIONS];assert.equal(questions.length,86);assert.equal(new Set(questions.map(q=>q.id)).size,86);
 assert.equal(questions.filter(q=>q.country==='nz').length,14);
 for(const c of ['au','jp','uk'])assert.equal(questions.filter(q=>q.country===c).length,24);
 for(const q of questions){assert.ok(CATEGORIES.includes(q.category),q.id);assert.ok(q.prompt&&q.scope);assert.ok(new URL(q.source).protocol.startsWith('http'));assert.ok(q.answers.length>=2);assert.ok(q.answers.some(a=>a.band===5));const seen=new Map();for(const a of q.answers){assert.ok(a.band>=0&&a.band<=5);for(const alias of [a.text,...a.aliases]){const n=normaliseAnswer(alias);assert.ok(n);assert.ok(!seen.has(n)||seen.get(n)===a.id,`${q.id} ${alias}`);seen.set(n,a.id);}}}
});
test('foreign and NZ travel routes hit all five stops at their score thresholds',()=>{
 for(const d of DESTINATIONS){const legs=routeGeometry(d.route);for(let i=0;i<5;i++){const expected=i===4?legs[3].at(-1):legs[i][0];const actual=routeProgress(d.route,[0,120,280,450,700][i]).point;assert.ok(Math.hypot(expected.x-actual.x,expected.y-actual.y)<1e-8);}}
});
test('overseas pools have no near-duplicate prompts and use answer-specific sources',()=>{
 const words=t=>new Set(normaliseAnswer(t).split(' '));
 for(const c of ['au','jp','uk']){const pool=TRAVEL_QUESTIONS.filter(q=>q.country===c);
  for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++){const a=words(pool[i].prompt),b=words(pool[j].prompt);const shared=[...a].filter(w=>b.has(w)).length;assert.ok(shared/(a.size+b.size-shared)<0.85,`${pool[i].id} ~ ${pool[j].id}`);}}
 for(const q of TRAVEL_QUESTIONS_2)assert.ok(new URL(q.source).pathname.split('/').filter(Boolean).length>=2,q.id);
});
