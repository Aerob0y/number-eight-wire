import { journeyForDate, journeyForGame } from './engine.js';
import { BANDS } from './data.js';

/** Treat local saves as untrusted input. Old/incomplete content revisions fail closed. */
export function validGame(value) {
  try {
    if (!value || ![1, 3].includes(value.version) || typeof value.date !== 'string' || typeof value.practice !== 'boolean' || typeof value.timed !== 'boolean') return false;
    if (!['ready','question','feedback','complete'].includes(value.phase) || !Number.isInteger(value.index) || value.index < 0 || value.index > 6 || !Array.isArray(value.results)) return false;
    if (value.version === 3) {
      if (value.bankVersion !== 3 || !['nz', 'au', 'jp', 'uk'].includes(value.destinationId) || !['easy', 'challenge'].includes(value.difficulty) || !Number.isSafeInteger(value.seed) || value.seed < 0 || !Array.isArray(value.questionIds) || value.questionIds.length !== 7 || new Set(value.questionIds).size !== 7) return false;
    } else if (value.bankVersion !== undefined && ![1,2].includes(value.bankVersion)) return false;
    const journey = value.version === 3 ? journeyForGame(value) : journeyForDate(value.date,value.bankVersion ?? 1);
    if (journey.id !== value.journeyId) return false;
    const expected = value.phase === 'complete' ? 7 : value.index + (value.phase === 'feedback' ? 1 : 0);
    if (value.results.length !== expected || (value.phase === 'complete' && value.index !== 6) || (value.phase === 'ready' && value.index !== 0)) return false;
    if (value.phase === 'question' && value.timed ? !Number.isFinite(value.deadline) : value.deadline !== null) return false;
    return value.results.every((r,i) => {
      const question = journey.questions[i];
      if (!r || r.questionId !== question.id || typeof r.timedOut !== 'boolean') return false;
      if (r.timedOut) return r.km === 0 && r.answerId === null && r.band === null && r.answerText === null;
      const answer = question.answers.find(a=>a.id===r.answerId);
      return answer && r.answerText === answer.text && r.band === answer.band && r.km === BANDS[answer.band].km;
    });
  } catch { return false; }
}
