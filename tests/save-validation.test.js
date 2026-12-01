import test from 'node:test';
import assert from 'node:assert/strict';
import { validGame } from '../src/save-validation.js';
import { createGame, startRound, skipRound, nextRound, submitAnswer, journeyForDate, totalKm, expireRound } from '../src/engine.js';

test('real game states survive JSON save and restore in both timer modes',()=>{
  for(const timed of [true,false]) {
    let game=createGame('2026-12-01',{timed});
    assert.ok(validGame(game));
    game=startRound(game,1000);
    while(game.phase!=='complete') {
      assert.ok(validGame(JSON.parse(JSON.stringify(game))));
      game=game.phase==='question'?skipRound(game):nextRound(game,2000);
    }
    assert.ok(validGame(game));
  }
});
test('corrupt saves cannot reach rendering or invent scores',()=>{
  const game=startRound(createGame('2026-12-01'),1000);
  for(const bad of [null,{}, {...game,index:7}, {...game,deadline:null}, {...game,practice:'no'}, {...game,results:[null]}, {...game,phase:'complete'}, {...game,date:'2026-02-31'}]) assert.equal(validGame(bad),false);
  const q=journeyForDate(game.date).questions[0];
  const answered=submitAnswer(game,q.answers[0].text,1001).game;
  assert.ok(validGame(answered));
  assert.equal(validGame({...answered,results:[{...answered.results[0],km:999}]}),false);
});
test('seven rare answers reach 700 km and transitions do not mutate saved inputs',()=>{
  let game=startRound(createGame('2026-12-01',{timed:false}),1000);
  const initial=JSON.stringify(game);
  const original=game;
  for(const q of journeyForDate(game.date).questions) {
    const answer=q.answers.find(a=>a.band===5);
    assert.ok(answer,q.id);
    game=submitAnswer(game,answer.text,999999).game;
    game=nextRound(game,999999);
  }
  assert.equal(totalKm(game),700);
  assert.equal(game.phase,'complete');
  assert.equal(JSON.stringify(original),initial);
  assert.ok(validGame(game));
});
test('an untimed round does not expire even after a long interruption',()=>{
  const game=startRound(createGame('2026-12-01',{timed:false}),0);
  assert.equal(expireRound(game,99999999),game);
});
