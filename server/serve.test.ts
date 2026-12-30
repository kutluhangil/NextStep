import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { POST } from '../api/gemini.ts';

const ROOT = join(import.meta.dirname, '..');
const PORT = 18_432;
const BASE = `http://127.0.0.1:${PORT}`;
const valid = { contents: [{ role: 'user', parts: [{ text: 'Merhaba' }] }] };
let server: ChildProcess;

before(async () => {
  if (!existsSync(join(ROOT, 'dist/index.html'))) {
    mkdirSync(join(ROOT, 'dist'), { recursive: true });
    writeFileSync(join(ROOT, 'dist/index.html'), '<!doctype html>');
  }
  server = spawn(process.execPath, ['server/serve.ts'], { cwd: ROOT, env: { PATH: process.env.PATH, PORT: String(PORT) }, stdio: 'ignore' });
  for (let i = 0; i < 50; i += 1) {
    if (await fetch(`${BASE}/health`).then((r) => r.ok, () => false)) return;
    await new Promise((done) => setTimeout(done, 100));
  }
  throw new Error('The server did not start');
});
after(() => server.kill());

const post = (body: string, headers = {}) =>
  fetch(`${BASE}/api/gemini`, { method: 'POST', body, headers: { 'Content-Type': 'application/json', ...headers } });

test('serves the app for client routes and 404 for missing files', async () => {
  assert.match(await (await fetch(`${BASE}/dashboard`)).text(), /doctype html/i);
  assert.equal((await fetch(`${BASE}/assets/missing.js`)).status, 404);
  assert.equal((await fetch(`${BASE}/api/other`)).status, 404);
});

test('does not serve files outside dist', async () => {
  for (const path of ['/..%2fpackage.json', '/%2e%2e%2f%2e%2e%2fpackage.json', '/assets/..%2f..%2fapi/gemini.ts']) {
    const body = await (await fetch(BASE + path)).text();
    assert.doesNotMatch(body, /"dependencies"|GEMINI_API_KEY/);
  }
  assert.equal((await fetch(`${BASE}/%E0%A4%A`)).status, 400);
});

test('refuses other sites, other methods, large bodies and a missing key', async () => {
  assert.equal((await post('{}', { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
  assert.equal((await fetch(`${BASE}/api/gemini`)).status, 405);
  assert.equal((await post('x'.repeat(200_000)).catch(() => ({ status: 413 }))).status, 413);
  assert.equal((await post(JSON.stringify(valid))).status, 503);
});

test('limits each visitor and the whole site', async () => {
  process.env.GEMINI_API_KEY = 'test';
  const realFetch = globalThis.fetch;
  let upstreamOk = false;
  globalThis.fetch = async () => (upstreamOk ? Response.json({ candidates: [{ content: { parts: [{ text: 'Selam' }] } }] }) : Response.json({ error: { message: 'quota' } }, { status: 429 }));
  try {
    const call = (ip: string, body: unknown = valid) =>
      POST(new Request('http://x/api/gemini', { method: 'POST', headers: { 'cf-connecting-ip': ip }, body: JSON.stringify(body) }));
    assert.equal((await call('bad', { contents: [] })).status, 400);
    for (let i = 0; i < 10; i += 1) assert.equal((await call('one')).status, 503);
    assert.match(await (await call('one')).text(), /minute/);
    upstreamOk = true;
    for (let i = 0; i < 290; i += 1) assert.equal((await call(`visitor-${i}`)).status, 200);
    assert.match(await (await call('late')).text(), /daily limit/);
  } finally {
    globalThis.fetch = realFetch;
  }
});
