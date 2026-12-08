// Content lint for the question banks. Run by `npm run check` and tests/content-lint.test.js.
// Each rule returns problems as { rule, id, message }. Known problems that are accepted for now
// live in content-lint-allow.mjs with a reason, so new problems still fail the check.
import { normaliseAnswer } from '../src/engine.js';

// Common words that should carry macrons. Text fields are checked; aliases are not, because
// aliases deliberately hold the unmacroned spellings players type.
export const MACRON_WORDS = [
  'Māori', 'Tāmaki', 'kākāpō', 'kākā', 'tūī', 'whānau', 'Ōtautahi', 'takahē', 'kererū', 'pīwakawaka',
  'pōhutukawa', 'kōkako', 'hāngī', 'Taupō', 'Whakatāne', 'Wānaka', 'Ōpōtiki', 'Kāwhia', 'Rēinga',
  'Kāpiti', 'Pākehā', 'Ōtaki', 'Whā', 'Tūhoe', 'Ōhakune', 'Ōamaru',
];

// Single-segment paths that are site sections or landing pages rather than a citation.
const GENERIC_SEGMENTS = new Set(['browse', 'home', 'index', 'index.html', 'index.htm', 'about', 'explore']);
const LANGUAGE_SEGMENTS = /^(?:en|mi|ja|jp|en-nz|en-au|en-gb|en-us)$/i;

// Prompts at least this similar (word-set overlap) count as near-duplicates.
export const NEAR_DUPLICATE_THRESHOLD = 0.85;

function stripMarks(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function words(text) {
  return new Set(normaliseAnswer(text).split(' ').filter(Boolean));
}

function overlap(left, right) {
  let shared = 0;
  for (const word of left) if (right.has(word)) shared += 1;
  return shared / (left.size + right.size - shared || 1);
}

function checkIds(questions) {
  const problems = [];
  const seen = new Set();
  for (const question of questions) {
    if (seen.has(question.id)) problems.push({ rule: 'duplicate-id', id: question.id, message: `question ID ${question.id} is used more than once` });
    seen.add(question.id);
  }
  return problems;
}

function checkPrompts(questions) {
  const problems = [];
  const prepared = questions.map((question) => ({ question, key: normaliseAnswer(question.prompt), words: words(question.prompt) }));
  for (let i = 0; i < prepared.length; i += 1) {
    for (let j = i + 1; j < prepared.length; j += 1) {
      const [a, b] = [prepared[i], prepared[j]];
      // Banks for different countries may ask the same question about their own country.
      if ((a.question.country ?? 'nz') !== (b.question.country ?? 'nz')) continue;
      const id = `${a.question.id}~${b.question.id}`;
      if (a.key === b.key) problems.push({ rule: 'duplicate-prompt', id, message: `${a.question.id} and ${b.question.id} have the same prompt` });
      else {
        const score = overlap(a.words, b.words);
        if (score >= NEAR_DUPLICATE_THRESHOLD) problems.push({ rule: 'near-duplicate-prompt', id, message: `${a.question.id} and ${b.question.id} have near-identical prompts (${Math.round(score * 100)}% word overlap)` });
      }
    }
  }
  return problems;
}

function checkAnswers(question) {
  const problems = [];
  const texts = new Map();
  for (const answer of question.answers) {
    const key = normaliseAnswer(answer.text);
    if (texts.has(key)) problems.push({ rule: 'duplicate-answer', id: question.id, message: `${question.id}: answer “${answer.text}” is listed twice` });
    else texts.set(key, answer.id);
  }
  const owners = new Map(texts);
  for (const answer of question.answers) {
    for (const alias of answer.aliases ?? []) {
      const key = normaliseAnswer(alias);
      const owner = owners.get(key);
      if (owner && owner !== answer.id) problems.push({ rule: 'alias-collision', id: question.id, message: `${question.id}: alias “${alias}” of “${answer.text}” matches another answer` });
      else owners.set(key, answer.id);
    }
  }
  return problems;
}

export function shallowSource(source) {
  let url;
  try { url = new URL(source); } catch { return 'is not a valid URL'; }
  if (!/^https?:$/.test(url.protocol)) return 'is not an http(s) link';
  const segments = url.pathname.split('/').filter(Boolean).filter((segment) => !LANGUAGE_SEGMENTS.test(segment));
  if (segments.length === 0) return 'is a bare domain';
  if (segments.length === 1 && GENERIC_SEGMENTS.has(segments[0].toLowerCase())) return 'is a top-level page';
  return '';
}

function checkSource(question) {
  const reason = shallowSource(question.source);
  return reason ? [{ rule: 'shallow-source', id: question.id, message: `${question.id}: source ${question.source} ${reason}` }] : [];
}

const macronPatterns = MACRON_WORDS.map((word) => ({ word, pattern: new RegExp(`(?<![\\p{L}\\p{M}])${stripMarks(word)}(?![\\p{L}\\p{M}])`, 'giu') }));

export function missingMacrons(text) {
  const found = [];
  const plain = String(text ?? '').normalize('NFC');
  for (const { word, pattern } of macronPatterns) {
    for (const match of plain.matchAll(pattern)) found.push({ typed: match[0], word });
  }
  return found;
}

function checkMacrons(question) {
  const fields = [['prompt', question.prompt], ['scope', question.scope], ...question.answers.map((answer) => ['answer', answer.text])];
  const problems = [];
  for (const [field, text] of fields) {
    for (const { typed, word } of missingMacrons(text)) {
      problems.push({ rule: 'missing-macron', id: question.id, message: `${question.id}: ${field} has “${typed}”, expected “${word}”` });
    }
  }
  return problems;
}

/** Lint every question. `allow` is a list of { rule, id, reason } entries to skip. */
export function lintQuestions(questions, allow = []) {
  const problems = [
    ...checkIds(questions),
    ...checkPrompts(questions),
    ...questions.flatMap((question) => [...checkAnswers(question), ...checkSource(question), ...checkMacrons(question)]),
  ];
  const allowed = new Set(allow.map((entry) => `${entry.rule} ${entry.id}`));
  const used = new Set();
  const remaining = problems.filter((problem) => {
    const key = `${problem.rule} ${problem.id}`;
    if (!allowed.has(key)) return true;
    used.add(key);
    return false;
  });
  const stale = allow.filter((entry) => !used.has(`${entry.rule} ${entry.id}`));
  return { problems: remaining, stale };
}
