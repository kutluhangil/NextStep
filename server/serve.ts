// Serves the built site on the home server (Node 24, no dependencies).
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createTokenCheck } from './idToken.ts';
import { createMailApi, resend } from './mailApi.ts';

const DIST = join(import.meta.dirname, '../dist');
const PORT = Number(process.env.PORT) || 8080;
const FIREBASE_PROJECT = 'nextstep-app-dd68a';
const mailApi = createMailApi({
  dataDir: process.env.DATA_DIR ?? join(import.meta.dirname, '../.data'),
  checkToken: createTokenCheck(FIREBASE_PROJECT),
  send: process.env.RESEND_API_KEY ? resend(process.env.RESEND_API_KEY) : undefined,
});
const TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.zip': 'application/zip',
};
const SECURITY_HEADERS = {
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
};

function cacheFor(pathname: string) {
  if (pathname.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (pathname.startsWith('/landing/') && extname(pathname)) return 'public, max-age=86400';
  return 'no-cache';
}

// Only the landing page may frame the demo; nothing else can be framed.
const DEMO_HEADERS = { 'Content-Security-Policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" };

function sendText(res: ServerResponse, status: number, body: string) {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

async function serveFile(req: IncomingMessage, res: ServerResponse, pathname: string) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return sendText(res, 405, 'GET only');
  const wanted = normalize(join(DIST, pathname));
  if (wanted !== DIST && !wanted.startsWith(`${DIST}/`)) return sendText(res, 404, 'Not found');
  let file = wanted;
  let info = await stat(file).catch(() => null);
  if (!info?.isFile()) {
    // Client-side routes get the app; a missing asset stays a real 404.
    if (extname(pathname)) return sendText(res, 404, 'Not found');
    file = join(DIST, 'index.html');
    info = await stat(file);
  }
  res.writeHead(200, {
    ...SECURITY_HEADERS,
    ...(pathname === '/demo.html' ? DEMO_HEADERS : {}),
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'Content-Length': info.size,
    'Cache-Control': cacheFor(pathname),
  });
  if (req.method === 'HEAD') return res.end();
  await pipeline(createReadStream(file), res);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === '/health') return sendText(res, 200, 'ok');
    if (pathname.startsWith('/api/')) return await mailApi.handle(req, res, url, SECURITY_HEADERS);
    return await serveFile(req, res, pathname);
  } catch (error) {
    const invalidUrl = error instanceof URIError || (error instanceof TypeError && 'code' in error && error.code === 'ERR_INVALID_URL');
    if (res.headersSent) return res.destroy();
    if (!invalidUrl) console.error(error instanceof Error ? error.message : 'Unknown error');
    return sendText(res, invalidUrl ? 400 : 500, invalidUrl ? 'Bad request' : 'Server error');
  }
});
server.requestTimeout = 60_000;
server.listen(PORT);

let sending = false;
setInterval(async () => {
  if (sending) return;
  sending = true;
  await mailApi.sendDue().catch((error: Error) => console.error(error.message));
  sending = false;
}, 15 * 60_000).unref();
process.on('SIGTERM', () => server.close(() => process.exit(0)));
