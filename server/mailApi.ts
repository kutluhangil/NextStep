// Reminder mails and the feedback form. Without a Resend key nothing is sent or newly stored.
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';
import { digest, type MailItem, type Subscriber } from './digest.ts';
import type { Account } from './idToken.ts';

const FROM = 'NextStep <nextstep@kutluhangil.dev>';
const SUPPORT = 'destek@kutluhangil.dev';
const MAX_BODY = 512 * 1024;
const MAX_ITEMS = 500;
/** The Resend quota is shared with other projects; what does not fit goes out the next day. */
const MAX_REMINDERS_A_DAY = 60;
const MAX_FEEDBACK_A_DAY = 20;
const SEND_HOUR = 9;
const OPEN_STATUSES = ['Süreçte', 'Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı', 'Vaka / Ödev', 'Teklif Alındı'];

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  headers?: Record<string, string>;
  /** The provider drops a repeat with the same id. */
  id: string;
}
/** Resolves to the HTTP status of the provider. */
export type SendMail = (mail: Mail) => Promise<number>;

export const resend = (apiKey: string): SendMail => async ({ to, subject, text, html, replyTo, headers, id }) => {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': id },
    body: JSON.stringify({ from: FROM, to: [to], subject, text, html, reply_to: replyTo, headers }),
    signal: AbortSignal.timeout(15_000),
  });
  await response.body?.cancel();
  return response.status;
};

class HttpError extends Error {
  status: number;
  constructor(status: number) {
    super(`HTTP ${status}`);
    this.status = status;
  }
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413);
    chunks.push(chunk);
  }
  try {
    const body: unknown = JSON.parse(Buffer.concat(chunks).toString());
    if (typeof body === 'object' && body !== null) return body as Record<string, unknown>;
  } catch { /* Answered below. */ }
  throw new HttpError(400);
}

const text = (value: unknown, limit: number) => (typeof value === 'string' ? value.trim().slice(0, limit) : '');
const day = (value: unknown) => (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '');

function readItems(value: unknown): MailItem[] {
  if (!Array.isArray(value)) throw new HttpError(400);
  return value.slice(0, MAX_ITEMS).filter((item) => OPEN_STATUSES.includes(item?.status)).map((item) => ({
    companyName: text(item.companyName, 120),
    position: text(item.position, 160),
    status: item.status,
    date: day(item.date),
    followUpDate: day(item.followUpDate),
    interviewDate: day(item.interviewDate),
  }));
}

/** Counts per name inside a window, and forgets them when the window ends. */
function limiter(limit: number, windowMs: number, now: () => Date) {
  let since = 0;
  const counts = new Map<string, number>();
  return (name: string) => {
    if (now().getTime() - since > windowMs) {
      since = now().getTime();
      counts.clear();
    }
    const count = (counts.get(name) ?? 0) + 1;
    counts.set(name, count);
    return count <= limit;
  };
}

function istanbul(date: Date) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(date).map(({ type, value }) => [type, value]));
  return { today: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

const unsubscribePage = (done: boolean) => `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>NextStep</title>
<body style="font:17px/1.5 -apple-system,Segoe UI,Arial,sans-serif;max-width:420px;margin:20vh auto;padding:0 24px;text-align:center">${done
    ? '<h1>Hatırlatmalar kapandı</h1><p>Reminders are off.</p><p><a href="/" style="color:inherit">NextStep</a></p>'
    : '<h1>Hatırlatmaları kapat</h1><p>Turn off reminder mails?</p><form method="post"><button style="font:inherit;padding:12px 24px;border:0;border-radius:24px;background:#0a0a0a;color:#fff;cursor:pointer">Kapat / Turn off</button></form>'}</body></html>`;

interface Options {
  dataDir: string;
  checkToken: (token: string) => Promise<Account | null>;
  /** Missing when no key is set: the mail features then stay off. */
  send?: SendMail;
  now?: () => Date;
}

export function createMailApi({ dataDir, checkToken, send, now = () => new Date() }: Options) {
  const file = join(dataDir, 'reminders.json');
  let subscribers = new Map<string, Subscriber>();
  try {
    subscribers = new Map(Object.entries(JSON.parse(readFileSync(file, 'utf8'))));
  } catch (error) {
    // Only a missing file is a fresh start; a damaged one must not be overwritten.
    if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error;
  }
  const save = () => {
    mkdirSync(dataDir, { recursive: true });
    writeFileSync(`${file}.tmp`, JSON.stringify(Object.fromEntries(subscribers)), { mode: 0o600 });
    renameSync(`${file}.tmp`, file);
  };

  const perAddress = limiter(120, 60_000, now);
  const perAccount = limiter(5, 3_600_000, now);
  const feedbackToday = limiter(MAX_FEEDBACK_A_DAY, 86_400_000, now);
  let sentOn = { day: '', count: 0 };

  async function route(req: IncomingMessage, url: URL): Promise<{ status: number; json?: unknown; html?: string }> {
    const address = String(req.headers['cf-connecting-ip'] ?? req.socket.remoteAddress);
    if (!perAddress(address)) return { status: 429 };

    if (url.pathname === '/api/unsubscribe') {
      if (req.method === 'GET') return { status: 200, html: unsubscribePage(false) };
      if (req.method !== 'POST') return { status: 405 };
      const key = url.searchParams.get('key');
      const found = [...subscribers].find(([, s]) => s.key === key);
      if (found) {
        subscribers.delete(found[0]);
        save();
      }
      return { status: 200, html: unsubscribePage(true) };
    }

    const action = `${req.method} ${url.pathname}`;
    if (!['GET /api/mail', 'POST /api/reminders', 'PUT /api/reminders', 'DELETE /api/reminders', 'POST /api/feedback'].includes(action)) return { status: 404 };
    const account = await checkToken(req.headers.authorization?.replace(/^Bearer /, '') ?? '');
    if (!account) return { status: 401 };
    const current = subscribers.get(account.uid);

    if (action === 'GET /api/mail') return { status: 200, json: { available: Boolean(send), reminders: Boolean(send && current) } };
    if (action === 'DELETE /api/reminders') {
      if (subscribers.delete(account.uid)) save();
      return { status: 200, json: {} };
    }
    if (!send) return { status: 503 };

    if (action === 'POST /api/feedback') {
      const body = await readJson(req);
      const message = text(body.message, 5000);
      if (!message) return { status: 400 };
      if (!perAccount(account.uid) || !feedbackToday('all')) return { status: 429 };
      const status = await send({
        to: SUPPORT,
        subject: `NextStep: ${text(body.type, 40).replace(/\s+/g, ' ')}`,
        text: message,
        replyTo: account.email || undefined,
        id: `feedback-${randomBytes(12).toString('hex')}`,
      });
      return { status: status < 300 ? 200 : 502, json: {} };
    }

    // Anyone can sign up with someone else's address, so mail only goes to confirmed ones.
    if (!account.verified || !account.email) return { status: 403 };
    // An update from another device must not turn reminders back on.
    if (req.method === 'PUT' && !current) return { status: 409 };
    const body = await readJson(req);
    subscribers.set(account.uid, {
      email: account.email,
      lang: body.lang === 'en' ? 'en' : 'tr',
      items: readItems(body.items),
      sentThrough: current?.sentThrough ?? istanbul(now()).today,
      key: current?.key ?? randomBytes(24).toString('hex'),
    });
    save();
    return { status: 200, json: {} };
  }

  async function handle(req: IncomingMessage, res: ServerResponse, url: URL, headers: Record<string, string>) {
    let answer;
    try {
      answer = await route(req, url);
    } catch (error) {
      if (!(error instanceof HttpError)) throw error;
      answer = { status: error.status };
    }
    const { status, html, json } = answer as Awaited<ReturnType<typeof route>>;
    res.writeHead(status, {
      ...headers,
      'Content-Type': html ? 'text/html; charset=utf-8' : 'application/json',
      'Cache-Control': 'no-store',
      ...(status === 413 ? { Connection: 'close' } : {}),
    });
    res.end(html ?? JSON.stringify(json ?? { error: status }));
  }

  /** Runs often; each person gets at most one mail a day, after nine in the morning. */
  async function sendDue() {
    const { today, hour } = istanbul(now());
    if (!send || hour < SEND_HOUR) return;
    if (sentOn.day !== today) sentOn = { day: today, count: 0 };
    for (const [uid, person] of [...subscribers]) {
      if (person.sentThrough >= today) continue;
      const mail = digest(person, today);
      if (mail) {
        if (sentOn.count >= MAX_REMINDERS_A_DAY) return;
        const status = await send({ ...mail, to: person.email, id: `reminder-${person.key.slice(0, 16)}-${today}` });
        // Key, quota and provider trouble pass, so the mail waits; a refused message would be refused again.
        if ([401, 403, 429].includes(status) || status >= 500) throw new Error(`Mail provider answered ${status}`);
        sentOn.count += 1;
      }
      // The person may have changed or left while the mail was on its way.
      const latest = subscribers.get(uid);
      if (latest) latest.sentThrough = today;
      save();
    }
  }

  return { handle, sendDue };
}
