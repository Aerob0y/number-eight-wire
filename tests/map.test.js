import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES, QUESTIONS } from '../src/data.js';
import { LANDMARKS, projectCoordinate, routeProgress, cameraBounds } from '../src/journey-map.js';
import { journeyForDate, createGame } from '../src/engine.js';
import { validGame } from '../src/save-validation.js';

test('all routes reach their geographic landmarks at the advertised score',()=>{
  for(const route of ROUTES){
    for(const landmark of route.landmarks){
      const p=routeProgress(route,landmark.km).point;
      const expected=projectCoordinate(...LANDMARKS[landmark.name]);
      assert.ok(Math.hypot(p.x-expected.x,p.y-expected.y)<1e-8,`${route.id}: ${landmark.name}`);
    }
    assert.deepEqual(routeProgress(route,-20).point,routeProgress(route,0).point);
    assert.deepEqual(routeProgress(route,900).point,routeProgress(route,700).point);
    const [x,y,w,h]=cameraBounds(route,true);
    for(const mark of route.landmarks){const p=projectCoordinate(...LANDMARKS[mark.name]);assert.ok(p.x>x&&p.x<x+w&&p.y>y&&p.y<y+h);}
  }
});
test('interpolated route is continuous on either side of every milestone',()=>{
  for(const route of ROUTES)for(const km of [120,280,450]){
    const before=routeProgress(route,km-.0001).point,after=routeProgress(route,km+.0001).point;
    assert.ok(Math.hypot(before.x-after.x,before.y-after.y)<.01);
  }
});
test('legacy daily selection stays fixed while new practice can use the expanded bank',()=>{
  const legacy=QUESTIONS.filter(q=>!/^([ab])-/.test(q.id));
  assert.equal(legacy.length,21);
  assert.deepEqual(journeyForDate('2026-12-01').questions.map(q=>q.id),['life-holidays','geo-lakes','music-middle-earth','history-earlier-pm','sport-gold','culture-stars','nature-banknotes']);
  assert.ok(journeyForDate('2026-12-10',1).questions.every(q=>legacy.includes(q)));
  assert.equal(createGame('2026-12-10').bankVersion,2);
  assert.equal(createGame('2026-12-01',{practice:true}).bankVersion,2);
  const save=createGame('2026-12-01');delete save.bankVersion;assert.ok(validGame(save));
  const seen=new Set();for(let i=0;i<15;i++){const date=new Date(Date.UTC(2026,11,2+i)).toISOString().slice(0,10);for(const q of journeyForDate(date,2).questions)seen.add(q.id);}
  assert.equal(seen.size,105);
});
