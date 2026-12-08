// Known content-lint problems accepted for now. Each entry needs a reason.
// Remove an entry once the problem is fixed; `npm run check` lists entries that no longer match.
const GENERIC_SOURCE = 'Generic home or section page; to be replaced with an answer-specific citation in #8.';
const genericSources = [
  'a-culture-directions', 'a-culture-question-words', 'a-music-dobbyn', 'b-sport-rwc-coaches',
  'easy-nz-island', 'easy-nz-flag', 'easy-nz-summer', 'easy-nz-winter', 'easy-nz-official-language',
  'au-ashes',
  'jp-islands', 'jp-flag', 'jp-writing', 'jp-seasons', 'jp-mountains', 'jp-food', 'jp-capitals', 'jp-sports', 'jp-culture',
  'jp-pokemon-starters', 'jp-pokemon-colours', 'jp-ghibli',
  'uk-capitals', 'uk-cities', 'uk-landmarks', 'uk-food', 'uk-sports', 'uk-hogwarts', 'uk-beatles',
  'uk-great-britain', 'uk-islands', 'uk-brontes', 'uk-mountains',
];

export const CONTENT_LINT_ALLOW = [
  { rule: 'near-duplicate-prompt', id: 'a-sport-allblacks-2011~a-sport-allblacks-2015', reason: 'Deliberate pair: different finals (2011 v France, 2015 v Australia) with different starting line-ups.' },
  ...genericSources.map((id) => ({ rule: 'shallow-source', id, reason: GENERIC_SOURCE })),
];
