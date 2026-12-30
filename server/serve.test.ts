import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

const ROOT = join(import.meta.dirname, '..');
const PORT = 18_432;
const BASE = `http://127.0.0.1:${PORT}`;
let server: ChildProcess;

before(async () => {
  mkdirSync(join(ROOT, 'dist'), { recursive: true });
  for (const page of ['dist/index.html', 'dist/demo.html']) {
    if (!existsSync(join(ROOT, page))) writeFileSync(join(ROOT, page), '<!doctype html>');
  }
  server = spawn(process.execPath, ['server/serve.ts'], { cwd: ROOT, env: { PATH: process.env.PATH, PORT: String(PORT) }, stdio: 'ignore' });
  for (let i = 0; i < 50; i += 1) {
    if (await fetch(`${BASE}/health`).then((r) => r.ok, () => false)) return;
    await new Promise((done) => setTimeout(done, 100));
  }
  throw new Error('The server did not start');
});
after(() => server.kill());

test('the mail API needs a signed-in account', async () => {
  for (const [method, path] of [['GET', 'mail'], ['POST', 'reminders'], ['DELETE', 'reminders'], ['POST', 'feedback']]) {
    assert.equal((await fetch(`${BASE}/api/${path}`, { method, headers: { Authorization: 'Bearer a.b.c' } })).status, 401, path);
  }
});

test('serves the app for client routes and 404 for missing files', async () => {
  assert.match(await (await fetch(`${BASE}/dashboard`)).text(), /doctype html/i);
  assert.equal((await fetch(`${BASE}/assets/missing.js`)).status, 404);
});

test('does not serve files outside dist', async () => {
  for (const path of ['/..%2fpackage.json', '/%2e%2e%2f%2e%2e%2fpackage.json', '/assets/..%2f..%2fserver/serve.ts']) {
    const body = await (await fetch(BASE + path)).text();
    assert.doesNotMatch(body, /"dependencies"|createServer/);
  }
  assert.equal((await fetch(`${BASE}/%E0%A4%A`)).status, 400);
});

test('unknown API paths are 404 and pages answer GET only', async () => {
  assert.equal((await fetch(`${BASE}/api/gemini`, { method: 'POST', body: '{}' })).status, 404);
  assert.equal((await fetch(`${BASE}/`, { method: 'POST', body: 'x' })).status, 405);
});

test('only the demo can be framed, and only by this site', async () => {
  const policy = async (path: string) => (await fetch(BASE + path)).headers.get('content-security-policy') ?? '';
  assert.match(await policy('/demo.html'), /frame-ancestors 'self'/);
  assert.match(await policy('/'), /frame-ancestors 'none'/);
});
