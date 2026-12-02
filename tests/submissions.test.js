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
