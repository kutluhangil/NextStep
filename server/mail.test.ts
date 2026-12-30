import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, afterEach, beforeEach, test } from 'node:test';
import { digest, type MailItem } from './digest.ts';
import { createTokenCheck } from './idToken.ts';
import { createMailApi, type Mail } from './mailApi.ts';

const item = (over: Partial<MailItem> = {}): MailItem => ({ companyName: 'Örnek', position: 'Geliştirici', status: 'Süreçte', date: '2026-12-22', followUpDate: '', interviewDate: '', ...over });
const person = (items: MailItem[], sentThrough = '2026-12-28') => ({ email: 'a@example.com', lang: 'tr' as const, items, sentThrough, key: 'k' });

test('mails a follow-up once, a week after applying', () => {
  const mail = digest(person([item()]), '2026-12-29');
  assert.match(mail!.text, /Takip zamanı geldi\n- Örnek, Geliştirici/);
  assert.equal(digest(person([item()], '2026-12-29'), '2026-12-30'), null);
  assert.equal(digest(person([]), '2026-12-28'), null);
});

test('announces an interview the day before, or the same day when it was missed', () => {
  assert.match(digest(person([item({ date: '2026-12-29', interviewDate: '2026-12-30' })]), '2026-12-29')!.text, /yarın/);
  assert.match(digest(person([item({ date: '2026-12-29', interviewDate: '2026-12-30' })]), '2026-12-30')!.text, /bugün/);
  assert.equal(digest(person([item({ date: '2026-12-29', interviewDate: '2026-12-30' })], '2026-12-29'), '2026-12-30'), null);
});

test('sums up the week on Monday and escapes names', () => {
  const mail = digest(person([item({ companyName: '<b>A</b>', date: '2026-12-01' })], '2027-01-03'), '2027-01-04');
  assert.match(mail!.subject, /Haftalık/);
  assert.match(mail!.text, /Üç haftadır yanıt yok/);
  assert.doesNotMatch(mail!.html, /<b>A/);
});

test('accepts only fresh tokens of this project with a valid signature', async () => {
  const pair = () => generateKeyPairSync('rsa', { modulusLength: 2048 });
  const { privateKey, publicKey } = pair();
  const check = createTokenCheck('p', async () => [{ ...publicKey.export({ format: 'jwk' }), kid: '1' }]);
  const now = Math.floor(Date.now() / 1000);
  const good = { aud: 'p', iss: 'https://securetoken.google.com/p', sub: 'u', iat: now, exp: now + 60, email: 'a@example.com', email_verified: true };
  const token = (claims: object, head: object = { alg: 'RS256', kid: '1' }, key = privateKey) => {
    const body = [head, claims].map((part) => Buffer.from(JSON.stringify(part)).toString('base64url')).join('.');
    return `${body}.${sign('RSA-SHA256', Buffer.from(body), key).toString('base64url')}`;
  };
  assert.deepEqual(await check(token(good)), { uid: 'u', email: 'a@example.com', verified: true });
  assert.equal(await check(token({ ...good, aud: 'other' })), null);
  assert.equal(await check(token({ ...good, exp: now - 1 })), null);
  assert.equal(await check(token({ ...good, sub: '' })), null);
  assert.equal(await check(token(good, { alg: 'none', kid: '1' })), null);
  assert.equal(await check(token(good, undefined, pair().privateKey)), null);
  for (const bad of ['', 'a.b.c', 'a.b', `${token(good)}.x`]) assert.equal(await check(bad), null);
});

let dir: string;
let sent: Mail[];
let status: number;
let time: Date;
const servers: Server[] = [];
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'nextstep-'));
  sent = [];
  status = 200;
  time = new Date('2026-12-28T07:00:00Z');
});
afterEach(() => rmSync(dir, { recursive: true }));
after(() => servers.forEach((server) => server.close()));

async function start(withKey = true) {
  const api = createMailApi({
    dataDir: dir,
    now: () => time,
    checkToken: async (token) => (token ? { uid: token, email: `${token}@example.com`, verified: token !== 'unverified' } : null),
    send: withKey ? async (mail) => { sent.push(mail); return status; } : undefined,
  });
  const server = createServer((req, res) => void api.handle(req, res, new URL(req.url!, 'http://localhost'), {}));
  servers.push(server);
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
  const call = (method: string, path: string, token = '', body?: unknown) => fetch(`${base}/${path}`, { method, headers: { Authorization: `Bearer ${token}` }, body: body === undefined ? undefined : JSON.stringify(body) });
  return { api, call };
}
const stored = () => JSON.parse(readFileSync(join(dir, 'reminders.json'), 'utf8'));

test('reminders can be turned on, updated, mailed once a day and turned off', async () => {
  const { api, call } = await start();
  assert.equal((await call('PUT', 'reminders', 'ada', { items: [] })).status, 409);
  assert.equal((await call('POST', 'reminders', 'unverified', { items: [] })).status, 403);
  assert.equal((await call('POST', 'reminders', 'ada', { items: [item(), item({ status: 'Reddedildi' as never })] })).status, 200);
  assert.equal(stored().ada.items.length, 1);

  time = new Date('2026-12-29T05:59:00Z');
  await api.sendDue();
  assert.equal(sent.length, 0);
  time = new Date('2026-12-29T06:01:00Z');
  status = 429;
  await assert.rejects(api.sendDue());
  status = 200;
  await api.sendDue();
  await api.sendDue();
  assert.equal(sent.length, 2);
  assert.equal(sent[0].id, sent[1].id);
  assert.equal(sent[1].to, 'ada@example.com');

  const key = stored().ada.key;
  assert.equal((await call('GET', `unsubscribe?key=${key}`)).status, 200);
  assert.ok(stored().ada);
  await call('POST', 'unsubscribe?key=undefined');
  assert.ok(stored().ada);
  await call('POST', `unsubscribe?key=${key}`);
  assert.deepEqual(stored(), {});
});

test('without a key nothing is stored, but old data can still be deleted', async () => {
  await (await start()).call('POST', 'reminders', 'ada', { items: [item()] });
  const { call } = await start(false);
  assert.deepEqual(await (await call('GET', 'mail', 'ada')).json(), { available: false, reminders: false });
  assert.equal((await call('POST', 'reminders', 'eda', { items: [] })).status, 503);
  assert.equal((await call('DELETE', 'reminders', 'ada')).status, 200);
  assert.deepEqual(stored(), {});
});

test('feedback reaches support and is limited', async () => {
  const { call } = await start();
  assert.equal((await call('POST', 'feedback', 'ada', { type: 'Öneri', message: ' ' })).status, 400);
  for (let i = 0; i < 5; i += 1) assert.equal((await call('POST', 'feedback', 'ada', { type: 'Öneri', message: 'Merhaba' })).status, 200);
  assert.equal((await call('POST', 'feedback', 'ada', { type: 'Öneri', message: 'Merhaba' })).status, 429);
  assert.deepEqual([sent[0].to, sent[0].replyTo, sent[0].subject], ['destek@kutluhangil.dev', 'ada@example.com', 'NextStep: Öneri']);
  assert.equal((await call('POST', 'feedback', 'eda', { message: 'x'.repeat(600_000) }).catch(() => ({ status: 413 }))).status, 413);
});
