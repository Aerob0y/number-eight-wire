import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/data.js';
import { EASY_NZ_QUESTIONS, TRAVEL_QUESTIONS } from '../src/travel-data.js';

// Section and landing pages that were once used as citations but do not support specific answers.
const GENERIC_PAGES = new Set([
  'https://www.govt.nz/browse/',
  'https://www.stats.govt.nz/',
  'https://www.audioculture.co.nz/',
  'https://nzhistory.govt.nz/',
  'https://www.allblacks.com/',
  'https://maoridictionary.co.nz/',
  'https://www.doc.govt.nz/nature/',
  'https://www.doc.govt.nz/nature/native-animals/',
  'https://www.doc.govt.nz/nature/native-animals/birds/',
  'https://www.doc.govt.nz/nature/native-plants/',
  'https://www.tpk.govt.nz/en/te-ao-maori/maori-language',
  'https://www.lgnz.co.nz/local-government-in-new-zealand/',
  'https://www.lgnz.co.nz/local-government-in-nz/',
  'https://www.rbnz.govt.nz/money-and-cash/banknotes',
  'https://www.rbnz.govt.nz/money-and-cash/coins',
  'https://www.pmc.gov.au/resources/australian-symbols-booklet',
  'https://www.australia.com/en/facts-and-planning.html',
  'https://olympics.com/ioc/olympic-games',
  'https://olympic.org.nz/sports',
  'https://www.japan.travel/en/',
  'https://www.japan.go.jp/',
  'https://www.parliament.uk/',
  'https://www.gov.uk/government/organisations/office-for-national-statistics',
  'https://gg.govt.nz/news/role-governor-general',
]);

test('every question cites a specific page, not a home page or section landing page', () => {
  for (const question of [...QUESTIONS, ...EASY_NZ_QUESTIONS, ...TRAVEL_QUESTIONS]) {
    const url = new URL(question.source);
    assert.equal(url.protocol, 'https:', `${question.id}: source should use https`);
    assert.ok(url.pathname.replace(/\/+$/, '') !== '' || url.search, `${question.id}: source is a bare domain (${question.source})`);
    assert.ok(!GENERIC_PAGES.has(question.source), `${question.id}: source is a generic section page (${question.source})`);
  }
});
