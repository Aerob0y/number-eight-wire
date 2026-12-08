import {
  createGame,
  expireRound,
  journeyForDate,
  nextRound,
  nzDateKey,
  shareText,
  startRound,
  submitAnswer,
  skipRound,
  totalKm,
  calculateStreak,
  journeyForGame,
  getAnswerSuggestions,
} from './engine.js';
import { BANDS, QUESTIONS } from './data.js';
import { validGame } from './save-validation.js';
import { createJourneyMap, wildlifeIcon } from './journey-map.js';
import { DESTINATIONS, EASY_NZ_QUESTIONS, TRAVEL_QUESTIONS } from './travel-data.js';

const DAILY_KEY = 'number-eight-wire.daily.v1';
const PRACTICE_KEY = 'number-eight-wire.practice.v1';
const SETTINGS_KEY = 'number-eight-wire.settings.v1';
const HISTORY_KEY = 'number-eight-wire.history.v1';
const ACTIVE_KEY = 'number-eight-wire.active.v1';
const SELECTION_KEY = 'number-eight-wire.selection.v1';
const NEW_SEED_KEY = 'number-eight-wire.new-seed.v1';
const memory = new Map();
let practiceOffset = 1;
const main = document.querySelector('#main');
const journeyMap = createJourneyMap(document.querySelector('#map-stage'));
let storageProblem = false;
let game = null;
let settings = { timed: true };
let interval = null;
let notice = '';
let selection = { destinationId: 'nz', difficulty: 'easy' };
let flightPending = false;
let travellerBand = null;
let warnedAt = null;
const announcer = document.querySelector('#announcer');

/** Screen-reader announcement via a live region that survives re-renders. */
function announce(text) {
  if (!announcer) return;
  announcer.textContent = '';
  setTimeout(() => { announcer.textContent = text; }, 60);
}
function announceRound() {
  const j = journey(); const result = game.results.at(-1); const question = j.questions[game.index];
  if (!result) return;
  const total = `${totalKm(game)} of 700 km so far.`;
  if (result.km) announce(`Correct: ${result.answerText}. Plus ${result.km} km. ${total}`);
  else announce(`${result.skipped ? 'Skipped.' : 'Time’s up.'} One accepted answer was ${question.answers[0].text}. ${total}`);
}
function announceNext() {
  if (game.phase === 'complete') {
    const km = totalKm(game); const last = journey().route.landmarks.filter(l => km >= l.km).at(-1);
    announce(`Journey complete: ${km} km.${last ? ` You reached ${last.name}.` : ''}`);
  } else announce(`Question ${game.index + 1} of 7.${game.timed ? ' 25 seconds.' : ''}`);
}

function read(key, fallback) {
  if (memory.has(key)) return memory.get(key);
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { storageProblem = true; return fallback; }
}
function write(key, value) {
  memory.set(key, value);
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { storageProblem = true; }
}
function save() { if (game) { write(game.practice ? PRACTICE_KEY : DAILY_KEY, game); write(ACTIVE_KEY, game.practice ? 'practice' : 'daily'); } }
function clearSaved(practice) { const key = practice ? PRACTICE_KEY : DAILY_KEY; memory.set(key, null); try { localStorage.removeItem(key); } catch { storageProblem = true; } }
function history() { const value = read(HISTORY_KEY, null); return {completedDates: Array.isArray(value?.completedDates) ? value.completedDates.filter(date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) : []}; }
function recordCompletion() {
  if (game.practice) return;
  const data = history();
  if (!data.completedDates.includes(game.date)) { data.completedDates.push(game.date); write(HISTORY_KEY, data); }
}
function init() {
  settings = { timed: read(SETTINGS_KEY, null)?.timed !== false };
  const savedSelection=read(SELECTION_KEY,null);
  if(DESTINATIONS.some(d=>d.id===savedSelection?.destinationId)&&['easy','challenge'].includes(savedSelection?.difficulty))selection=savedSelection;
  const daily = read(DAILY_KEY, null); const practice = read(PRACTICE_KEY, null);
  // An unfinished daily is intentionally resumed even after midnight. A finished
  // one remains available for its own date, while a new date starts from home.
  const usableDaily = validGame(daily) && (daily.phase !== 'complete' || daily.date === nzDateKey(new Date()));
  const active = read(ACTIVE_KEY, 'daily');
  game = active === 'home' ? null : active === 'practice' && validGame(practice) ? practice : usableDaily ? daily : null;
  if (game?.phase === 'question' && game.timed && Date.now() >= game.deadline) game = expireRound(game, Date.now());
  if (game?.phase === 'ready') game = startRound(game, Date.now());
  travellerBand = game?.results?.filter(result=>result.km).at(-1)?.band ?? null;
  if (game?.phase === 'complete') recordCompletion();
  save();
  render();
}
function setSettings(next) { settings = { ...settings, ...next }; write(SETTINGS_KEY, settings); render(); }
function nextSeed(){const n=(Number(read(NEW_SEED_KEY,0))||0)+1;write(NEW_SEED_KEY,n);return n;}
function begin(practice, fresh=false) {
  const today = nzDateKey(new Date());
  // A neighbouring deterministic journey gives practice its own question set.
  const date = practice ? new Date(Date.parse(`${today}T12:00:00Z`) - practiceOffset++ * 86_400_000).toISOString().slice(0, 10) : today;
  const saved = read(practice ? PRACTICE_KEY : DAILY_KEY, null);
  if (!fresh && validGame(saved) && saved.practice === practice && (practice ? saved.phase !== 'complete' : saved.phase !== 'complete' || saved.date === today)) {
    game = saved.phase === 'ready' ? startRound(saved, Date.now()) : expireRound(saved, Date.now());
    save(); render(); return;
  }
  const options=practice?selection:{destinationId:'nz',difficulty:'easy'};
  travellerBand=null;
  game = createGame(date, { practice, timed: settings.timed, now: Date.now(), destinationId:options.destinationId, difficulty:options.difficulty, seed:fresh?nextSeed():0, daily:!practice });
  if(practice&&selection.destinationId!=='nz'){game={...game,flightSeen:false};save();flightPending=true;render();journeyMap.flight?.({destinationId:selection.destinationId,onComplete:finishFlight});}
  else { game = startRound(game, Date.now()); save(); render(); }
}
function journey() { return game && (journeyForGame(game) || journeyForDate(game.date,game.bankVersion ?? 1)); }
function fmtTime() {
  if (!game?.timed) return 'Timer off';
  return `${Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000))} seconds`;
}
function routeMarkup() {
  const route = journey().route; const km = totalKm(game);
  const next = route.landmarks.find(l=>l.km>km);
  return `<section class="route" aria-label="Journey progress"><div class="route-head"><span>${escapeHtml(route.name)}</span><strong>${km}<small> / 700 km</small></strong></div><div class="road" role="progressbar" aria-label="Distance travelled" aria-valuemin="0" aria-valuemax="700" aria-valuenow="${km}"><div class="road-fill" style="width:${km/7}%"></div>${route.landmarks.map(l=>`<i class="road-stop ${km>=l.km?'reached':''}" style="left:${l.km/7}%"></i>`).join('')}</div><p class="next-stop">${next?`${next.km-km} km to ${escapeHtml(next.name)}`:'The whole road. You made it.'}</p></section>`;
}
function landing() {
  const completed = history().completedDates;
  const streak = calculateStreak(completed, nzDateKey(new Date()));
  const daily = read(DAILY_KEY, null); const practice = read(PRACTICE_KEY, null);
  const hasDaily = validGame(daily) && (daily.phase !== 'complete' || daily.date === nzDateKey(new Date()));
  const hasPractice = validGame(practice) && practice.phase !== 'complete';
  return `<section class="hero"><p class="eyebrow"><span class="eyebrow-rule"></span> YOUR DAILY DETOUR</p><h1>A little off <br>the beaten <br><em>track.</em></h1><p class="lede">Seven questions. Kiwi roots. Roads around the world. Find the answer less travelled.</p><div class="trip-facts"><span><b>7</b> questions</span><span><b>25</b> seconds</span><span><b>700</b> km to go</span></div>
  <div class="streak"><span>${nzDateKey()} · NZ daily journey</span><strong>${streak} day${streak === 1 ? '' : 's'} streak</strong></div>
  <div class="actions"><button class="primary" data-action="daily">${hasDaily ? (daily.phase === 'complete' ? 'Today’s results' : 'Resume today’s journey') : 'Start today’s journey'}</button><button class="quiet" data-action="practice">${hasPractice ? 'Resume practice' : 'Practice run'}</button></div>
  <fieldset class="travel-picker"><legend>Choose a new practice journey</legend><label>Destination <select data-setting="destination"><option value="nz" ${selection.destinationId==='nz'?'selected':''}>New Zealand</option>${DESTINATIONS.filter(d=>d.id!=='nz').map(d=>`<option value="${d.id}" ${selection.destinationId===d.id?'selected':''}>${escapeHtml(d.name)}</option>`).join('')}</select></label><label>Question pool <select data-setting="difficulty"><option value="easy" ${selection.difficulty==='easy'?'selected':''}>Easy</option><option value="challenge" ${selection.difficulty==='challenge'?'selected':''}>Challenge</option></select></label><button type="button" class="primary" data-action="fresh">Play new game</button><small>Overseas games mix 3 or 4 NZ questions with 4 or 3 local questions. Fresh games replace practice, keep your daily journey, and resume after refresh.</small></fieldset>
  <details><summary>How to take the long way</summary><p>You have 25 seconds per question. Wrong guesses cost nothing; your first correct answer locks the round. Close spellings are shown for you to confirm. The next question starts only when you choose to continue.</p><p>Rarer answers reveal different wildlife and take you further. Rarity is an editorial estimate, not live player statistics.</p><ul class="bands">${BANDS.map((b,i)=>`<li>${wildlifeIcon(i)}<span>${b.name}</span><strong>${b.km} km</strong></li>`).join('')}</ul><p>A new daily journey begins at midnight in New Zealand. Practice uses another day’s questions and never changes your streak. There are ${QUESTIONS.length+EASY_NZ_QUESTIONS.length+TRAVEL_QUESTIONS.length} questions across the Easy, Challenge and travel pools.</p></details>
  <label class="toggle"><input type="checkbox" data-action="timer" ${settings.timed ? 'checked' : ''}> <span>25-second timer</span><small>Applies to new journeys. Saved rounds keep their original timer.</small></label></section>`;
}
function gameView() {
  if(flightPending)return `<section class="flight-card"><p class="eyebrow">Boarding call</p><h1>Taking the long way overseas.</h1><p>Your questions begin after the flight lands.</p><button class="quiet" data-action="skip-flight">Skip flight</button><button class="home" data-action="home">Save &amp; home</button></section>`;
  const j = journey(); const question = j.questions[game.index];
  if (game.phase === 'complete') return resultsView(j);
  if (game.phase === 'feedback') return feedbackView(j);
  return `<section class="play"><div class="play-top"><p class="eyebrow">${game.practice ? 'Practice journey' : 'Today’s journey'}</p><button class="home" data-action="home">Save &amp; home</button></div>${routeMarkup()}<div class="round-strip"><div class="round-dots" aria-label="Question ${game.index+1} of 7">${j.questions.map((_,i)=>`<span class="${i<game.index?'done':i===game.index?'current':''}">${i+1}</span>`).join('')}</div>
  <div class="timer ${game.timed && game.deadline - Date.now() < 6000 ? 'urgent' : ''}" aria-live="off">${fmtTime()}</div></div>
  <p class="category">${escapeHtml((question.country ? `${question.country.toUpperCase()} · ` : '') + question.category)}</p><h1 id="question-prompt">${escapeHtml(question.prompt)}</h1>${question.scope ? `<p class="scope" id="question-scope">${escapeHtml(question.scope)}</p>` : ''}
  <form id="answer-form"><label for="answer">Your answer</label><div class="answer-row"><input id="answer" name="answer" autocomplete="off" maxlength="160" autofocus required aria-describedby="question-prompt${question.scope ? ' question-scope' : ''}"><button class="primary">Try it</button></div></form>
  <div id="answer-message" class="message">${notice || 'Wrong answers cost nothing. Give it a go.'}</div><button class="skip" data-action="skip">Skip this question</button></section>`;
}
function feedbackView(j) {
  const result = game.results.at(-1); const question = j.questions[game.index]; const band = result.km ? BANDS[result.band] : null;
  return `<section class="feedback"><p class="eyebrow">${result.skipped ? 'A moment to take in the view' : result.timedOut ? 'Time’s up' : 'A sighting along the way'}</p>${band?`<div class="wildlife-portrait">${wildlifeIcon(result.band)}</div><p class="wildlife-name">${escapeHtml(band.name)}</p>`:'<div class="no-sighting" aria-hidden="true">—</div>'}<h1>${result.km?`+${result.km}`:'0'}<small> km</small></h1><p class="feedback-answer">${result.km?`<strong>${escapeHtml(result.answerText)}</strong> takes you further.`:`One accepted answer was <strong>${escapeHtml(question.answers[0].text)}</strong>.`}</p>${routeMarkup()}<button class="primary" data-action="next">${game.index+1===j.questions.length?'See journey results':'Keep exploring'}</button><button class="home" data-action="home">Save &amp; home</button></section>`;
}
function resultsView(j) {
  const km = totalKm(game); const landmarks = j.route.landmarks.filter(l => km >= l.km); const last = landmarks.at(-1);
  return `<section class="results"><p class="eyebrow">${game.practice ? 'Practice complete' : 'Journey complete'}</p><h1>${km} km</h1><p class="lede">${last ? `You reached ${escapeHtml(last.name)}.` : 'You set off from the first marker.'}</p>${routeMarkup()}<div class="actions"><button class="primary" data-action="share">Share the route</button><button class="quiet" data-action="new">${game.practice ? 'Play new game' : 'Return home'}</button></div><p class="copy-note" id="copy-note" role="status"></p><h2>Answer review</h2><ol class="review">${j.questions.map((q, i) => { const r = game.results[i]; const resultBand = r?.km ? BANDS[r.band] : null; return `<li><span>${i + 1}</span><div><strong>${escapeHtml(q.category)}</strong><p>${escapeHtml(q.prompt)}</p><p class="answer-review">${r?.km ? `${escapeHtml(r.answerText)} · ${r.km} km${resultBand ? ` · ${escapeHtml(resultBand.name)}` : ''}` : 'No distance scored'}</p><details><summary>Accepted answers</summary><p>${escapeHtml(q.answers.map(a => a.text).join(' / '))}</p></details></div></li>`; }).join('')}</ol></section>`;
}
function escapeHtml(value = '') { const el = document.createElement('span'); el.textContent = String(value); return el.innerHTML.replaceAll('"', '&quot;'); }
function render({animate=false}={}) {
  clearInterval(interval); notice = notice || '';
  main.innerHTML = `${storageProblem ? '<p class="storage-warning" role="alert">This browser cannot save your progress right now. You can still play this session.</p>' : ''}${game ? gameView() : landing()}`;
  bind();
  const mapJourney=game?journey():journeyForDate(nzDateKey());
  travellerBand=game?.results?.filter(result=>result.km).at(-1)?.band??null;
  journeyMap.update({route:mapJourney.route,km:game?totalKm(game):0,band:game?.phase==='feedback'?game.results.at(-1)?.band:null,travellerBand,animate,focus:!!game});
  document.body.dataset.screen=flightPending?'flight':game?.phase || 'home';
  if (game?.phase === 'complete' && game.practice) {
    const home = document.createElement('button'); home.className='quiet'; home.textContent='Return home';
    home.addEventListener('click',()=>{save();write(ACTIVE_KEY,'home');game=null;notice='';render();});
    main.querySelector('.actions').append(home);
  }
  if (game?.phase === 'question') document.querySelector('#answer')?.focus({preventScroll:true});
  else main.focus({preventScroll:true});
  if (game?.phase === 'question' && game.timed) interval = setInterval(tick, 250);
}
function tick() {
  if (!game || game.phase !== 'question') return;
  if (Date.now() >= game.deadline) { game = expireRound(game, Date.now()); save(); notice = ''; render(); announceRound(); }
  else {
    const timer = document.querySelector('.timer'); if (timer) { timer.textContent = fmtTime(); timer.classList.toggle('urgent', game.deadline - Date.now() < 6000); }
    const left = Math.ceil((game.deadline - Date.now()) / 1000); const key = `${game.journeyId}:${game.index}:${left}`;
    if ((left === 10 || left === 5) && warnedAt !== key) { warnedAt = key; announce(`${left} seconds left.`); }
  }
}
function finishFlight(){
  if(!game||!flightPending)return;
  flightPending=false; game={...game,flightSeen:true}; game=startRound(game,Date.now()); save(); render();
}
function bind() {
  document.querySelector('[data-action="daily"]')?.addEventListener('click', () => begin(false));
  document.querySelector('[data-action="practice"]')?.addEventListener('click', () => begin(true));
  document.querySelector('[data-action="fresh"]')?.addEventListener('click', () => begin(true,true));
  document.querySelector('[data-action="skip-flight"]')?.addEventListener('click', () => {journeyMap.cancelFlight?.();finishFlight();});
  document.querySelector('[data-setting="destination"]')?.addEventListener('change',e=>{selection.destinationId=e.target.value;write(SELECTION_KEY,selection);});
  document.querySelector('[data-setting="difficulty"]')?.addEventListener('change',e=>{selection.difficulty=e.target.value;write(SELECTION_KEY,selection);});
  document.querySelector('[data-action="timer"]')?.addEventListener('change', e => setSettings({ timed: e.target.checked }));
  document.querySelector('[data-action="skip"]')?.addEventListener('click', () => { game = skipRound(game); save(); notice = ''; render(); announceRound(); });
  document.querySelector('[data-action="next"]')?.addEventListener('click', () => { game = nextRound(game, Date.now()); if (game.phase === 'complete') recordCompletion(); save(); notice = ''; render(); announceNext(); });
  document.querySelectorAll('[data-action="home"]').forEach(button => button.addEventListener('click', () => { journeyMap.cancelFlight?.();flightPending=false;save(); write(ACTIVE_KEY,'home'); game = null; notice = ''; render(); }));
  document.querySelector('[data-action="new"]')?.addEventListener('click', () => { const wasPractice=game.practice; if(wasPractice){selection={destinationId:game.destinationId||'nz',difficulty:game.difficulty||'easy'};write(SELECTION_KEY,selection);clearSaved(true);} game=null; notice=''; if(wasPractice) begin(true,true); else { write(ACTIVE_KEY,'home'); render(); } });
  document.querySelector('[data-action="share"]')?.addEventListener('click', copyShare);
  document.querySelector('#answer-form')?.addEventListener('submit', answer);
}
function answer(event) {
  event.preventDefault(); if (!game || game.phase !== 'question') return;
  const input = event.currentTarget.elements.answer; const text = input.value;
  if (game.timed && Date.now() >= game.deadline) { game = expireRound(game, Date.now()); save(); render(); announceRound(); return; }
  const outcome = submitAnswer(game, text, Date.now());
  const fuzzy=getAnswerSuggestions(journey().questions[game.index],text);
  if (outcome.match.status === 'suggestion' || (outcome.match.status === 'incorrect' && fuzzy.length)) {
    const message = document.querySelector('#answer-message');
    const choices=outcome.match.status==='suggestion'?outcome.match.answers:fuzzy;
    message.innerHTML = `Did you mean ${choices.map(a => `<button class="suggestion" data-suggestion="${escapeHtml(a.text)}">${escapeHtml(a.text)}</button>`).join(' or ')}?`;
    message.querySelectorAll('[data-suggestion]').forEach(button => button.addEventListener('click', () => confirmSuggestion(button.dataset.suggestion)));
    announce(`Did you mean ${choices.map(a => a.text).join(' or ')}? Choose a suggestion to confirm it.`);
    return;
  }
  game = outcome.game; save(); notice = outcome.match.status === 'incorrect' ? 'Not this time — keep trying.' : ''; render({animate:outcome.match.status==='correct'});
  if (outcome.match.status === 'correct') announceRound(); else if (outcome.match.status === 'incorrect') announce('Not this time. Keep trying.');
}
function confirmSuggestion(text) { const outcome = submitAnswer(game, text, Date.now()); game = outcome.game; save(); notice = ''; render({animate:outcome.match.status==='correct'}); if (outcome.match.status === 'correct') announceRound(); }
async function copyShare() {
  const text = shareText(game); const note = document.querySelector('#copy-note');
  try { await navigator.clipboard.writeText(text); note.textContent = 'Route summary copied — no answers included.'; }
  catch { note.innerHTML = `Copy this: <textarea readonly aria-label="Share text">${escapeHtml(text)}</textarea>`; note.querySelector('textarea')?.select(); }
}
init();
