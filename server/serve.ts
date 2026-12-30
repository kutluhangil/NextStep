// Serves the built site and its one API route on the home server (Node 24, no dependencies).
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { POST } from '../api/gemini.ts';

const API_PATH = '/api/gemini';
const DIST = join(import.meta.dirname, '../dist');
const PORT = Number(process.env.PORT) || 8080;
const MAX_BODY = 100_000;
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
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const SECURITY_HEADERS = {
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
};

async function readBody(req: IncomingMessage): Promise<Buffer | null> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function sendText(res: ServerResponse, status: number, body: string) {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

async function handleApi(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') return sendText(res, 405, 'POST only');
  const body = await readBody(req);
  if (!body) {
    res.setHeader('Connection', 'close');
    return sendText(res, 413, 'Request is too large');
  }
  const headers = new Headers();
  for (const name of ['content-type', 'sec-fetch-site', 'cf-connecting-ip']) {
    const value = req.headers[name];
    if (typeof value === 'string') headers.set(name, value);
  }
  const answer = await POST(new Request(`http://localhost${API_PATH}`, { method: 'POST', headers, body: new Uint8Array(body) }));
  res.writeHead(answer.status, { ...SECURITY_HEADERS, ...Object.fromEntries(answer.headers) });
  if (!answer.body) return res.end();
  await pipeline(Readable.fromWeb(answer.body as Parameters<typeof Readable.fromWeb>[0]), res);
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
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'Content-Length': info.size,
    'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  if (req.method === 'HEAD') return res.end();
  await pipeline(createReadStream(file), res);
}

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    if (pathname === '/health') return sendText(res, 200, 'ok');
    if (pathname === API_PATH) return await handleApi(req, res);
    if (pathname.startsWith('/api/')) return sendText(res, 404, 'Not found');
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
process.on('SIGTERM', () => server.close(() => process.exit(0)));
