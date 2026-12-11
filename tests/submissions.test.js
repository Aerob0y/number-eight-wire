import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { submissionHandler } from '../scripts/submissions.mjs';

const valid = { country: 'nz', category: 'Kiwi life', prompt: 'Name a friendly question?', scope: 'Use either item from the named source.', answers: ['First answer', 'Second answer'], source: 'https://example.test/reference' };

async function withServer(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'number-eight-wire-submissions-'));
  const resolvedDirectory = path.resolve(directory);
  const resolvedTemp = path.resolve(os.tmpdir());
  assert.equal(path.dirname(resolvedDirectory), resolvedTemp);
  assert.ok(path.basename(resolvedDirectory).startsWith('number-eight-wire-submissions-'));
  const server = http.createServer(submissionHandler({ directory, now: () => Date.UTC(2026, 11, 2) }));
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const { port } = server.address();
  try { await run({ directory, url: `http://127.0.0.1:${port}` }); }
  finally { await new Promise((resolve) => server.close(resolve)); await rm(resolvedDirectory, { recursive: true, force: true }); }
}
async function request(url, method, body, headers = {}) {
  const response = await fetch(`${url}/api/questions`, { method, headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...headers }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
  return { status: response.status, json: await response.json() };
}

test('POST persists a pending moderation entry as JSONL in a supplied temporary directory', async () => {
  await withServer(async ({ directory, url }) => {
    const response = await request(url, 'POST', valid);
    assert.equal(response.status, 201);
    assert.match(response.json.id, /^[0-9a-f-]{36}$/);
    assert.equal(response.json.status, 'pending-review');
    assert.deepEqual(await readdir(directory), ['questions.jsonl']);
    const entry = JSON.parse((await readFile(path.join(directory, 'questions.jsonl'), 'utf8')).trim());
    assert.equal(entry.status, 'pending-review');
    assert.equal(entry.prompt, valid.prompt);
    assert.deepEqual(entry.answers, valid.answers);
  });
});

test('endpoint rejects malformed, duplicate, oversized, cross-origin, and non-POST requests', async () => {
  await withServer(async ({ url }) => {
    assert.equal((await request(url, 'GET')).status, 405);
    assert.equal((await request(url, 'POST', '{not json')).status, 400);
    assert.equal((await request(url, 'POST', { ...valid, answers: ['Same', 'same!'] })).status, 400);
    assert.equal((await request(url, 'POST', valid, { Origin: 'https://other.example' })).status, 403);
    assert.equal((await request(url, 'POST', 'x'.repeat(12_001))).status, 413);
  });
});

test('malicious-looking text remains JSON data and is never published', async () => {
  await withServer(async ({ directory, url }) => {
    const payload = { ...valid, prompt: '<img src=x onerror=alert(1)>', scope: '<script>nope</script>' };
    assert.equal((await request(url, 'POST', payload)).status, 201);
    const entry = JSON.parse(await readFile(path.join(directory, 'questions.jsonl'), 'utf8'));
    assert.equal(entry.prompt, payload.prompt);
    assert.equal(entry.scope, payload.scope);
    assert.deepEqual(await readdir(directory), ['questions.jsonl']);
  });
});

test('the endpoint rate limits the eleventh valid suggestion from one client', async () => {
  await withServer(async ({ url }) => {
    for (let number = 0; number < 10; number += 1) {
      const payload = { ...valid, prompt: `Question number ${number}?`, source: `https://example.test/${number}` };
      assert.equal((await request(url, 'POST', payload)).status, 201);
    }
    assert.equal((await request(url, 'POST', { ...valid, prompt: 'Question number eleven?' })).status, 429);
  });
});

test('static fallback links to a prefilled GitHub issue form', async () => {
  const { suggestionIssueUrl, SUGGESTION_TEMPLATE } = await import('../src/submission-schema.js');
  const { readFile } = await import('node:fs/promises');
  const url = new URL(suggestionIssueUrl({ ...valid, answers: ['Māori answer', 'Second & last'] }));
  assert.equal(url.origin + url.pathname, 'https://github.com/Aerob0y/number-eight-wire/issues/new');
  assert.equal(url.searchParams.get('template'), SUGGESTION_TEMPLATE);
  assert.equal(url.searchParams.get('country'), 'New Zealand');
  assert.equal(url.searchParams.get('category'), 'Kiwi life');
  assert.equal(url.searchParams.get('difficulty'), 'Easy');
  assert.equal(new URL(suggestionIssueUrl({ ...valid, difficulty: 'challenge' })).searchParams.get('difficulty'), 'Challenge');
  assert.equal(url.searchParams.get('prompt'), valid.prompt);
  assert.equal(url.searchParams.get('answers'), 'Māori answer\nSecond & last');
  assert.equal(url.searchParams.get('source'), valid.source);
  assert.match(url.searchParams.get('title'), /^Question suggestion: /);
  assert.ok(url.href.length < 8000);
  // Every prefilled field must exist in the issue form, and the form must label suggestions.
  const form = await readFile(new URL('../.github/ISSUE_TEMPLATE/question-suggestion.yml', import.meta.url), 'utf8');
  for (const id of ['country', 'category', 'difficulty', 'prompt', 'scope', 'answers', 'source']) assert.match(form, new RegExp(`id: ${id}\\n`));
  assert.match(form, /labels: \["suggestion"\]/);
  for (const name of ['New Zealand', 'Australia', 'Japan', 'United Kingdom', 'Kiwi life', 'Nature and general knowledge', 'Easy', 'Challenge']) assert.ok(form.includes(`- ${name}`), name);
  const long = new URL(suggestionIssueUrl({ ...valid, prompt: 'x'.repeat(180) })).searchParams.get('title');
  assert.ok(long.length <= 'Question suggestion: '.length + 80);
});

test('suggestions need a difficulty and a specific source page', async () => {
  const { validateSubmission, SUGGESTION_FORM_URL } = await import('../src/submission-schema.js');
  const { readFile } = await import('node:fs/promises');
  assert.equal(validateSubmission(valid).value.difficulty, 'easy');
  assert.equal(validateSubmission({ ...valid, difficulty: 'challenge' }).value.difficulty, 'challenge');
  assert.equal(validateSubmission({ ...valid, difficulty: 'hard' }).ok, false);
  for (const source of ['https://teara.govt.nz', 'https://teara.govt.nz/']) assert.equal(validateSubmission({ ...valid, source }).ok, false, source);
  assert.equal(validateSubmission({ ...valid, source: 'https://teara.govt.nz/en/kiwi' }).ok, true);
  // The site footer links straight to the blank form.
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.includes(`href="${SUGGESTION_FORM_URL}"`));
});
