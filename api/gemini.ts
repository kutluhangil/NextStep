// Gemini proxy: GEMINI_API_KEY stays on the server and never reaches the browser.
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';
const MAX_CHARS = 24_000;
const MAX_MESSAGES = 40;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;
// The whole site shares one daily budget, so a flood of visitors cannot run up the bill.
const DAILY_LIMIT = Number(process.env.DAILY_CHAT_LIMIT) || 300;

interface Content {
    role?: 'user' | 'model';
    parts: { text: string }[];
}

interface GeminiAnswer {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
}

const recent = new Map<string, number[]>();
let budget = { day: '', used: 0 };

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
    if (recent.size > 5_000) recent.clear();
    recent.set(ip, [...hits, now]);
    return hits.length >= MAX_PER_WINDOW;
}

function takeFromBudget(): boolean {
    const day = new Date().toISOString().slice(0, 10);
    if (budget.day !== day) budget = { day, used: 0 };
    if (budget.used >= DAILY_LIMIT) return false;
    budget.used += 1;
    return true;
}

function clean(contents: unknown): Content[] | null {
    if (!Array.isArray(contents) || contents.length === 0 || contents.length > MAX_MESSAGES) return null;
    let size = 0;
    const out: Content[] = [];
    for (const content of contents) {
        if (!Array.isArray(content?.parts)) return null;
        const parts = content.parts.map((part: { text?: unknown } | null) => ({ text: String(part?.text ?? '') }));
        size += parts.reduce((sum: number, part: { text: string }) => sum + part.text.length, 0);
        out.push(content.role === 'user' || content.role === 'model' ? { role: content.role, parts } : { parts });
    }
    return size > MAX_CHARS ? null : out;
}

// Cloudflare replaces 502 and 504 answers with its own page, so failures use 503.
const reply = (status: number, body: { text: string } | { error: string }) =>
    Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request): Promise<Response> {
    const site = request.headers.get('sec-fetch-site');
    if (site && site !== 'same-origin') return reply(403, { error: 'Forbidden' });

    const key = process.env.GEMINI_API_KEY;
    if (!key) return reply(503, { error: 'Gemini is not configured' });
    if (isRateLimited(request.headers.get('cf-connecting-ip') ?? 'unknown')) {
        return reply(429, { error: 'Too many requests, try again in a minute' });
    }

    const body = (await request.json().catch(() => null)) as { contents?: unknown } | null;
    const contents = clean(body?.contents);
    if (!contents) return reply(400, { error: 'Invalid request' });
    if (!takeFromBudget()) return reply(429, { error: 'The daily limit is reached, try again tomorrow' });

    try {
        const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body: JSON.stringify({ contents }),
            signal: AbortSignal.timeout(30_000),
        });
        const json = (await upstream.json().catch(() => null)) as GeminiAnswer | null;
        if (!upstream.ok) {
            console.error(`Gemini answered ${upstream.status}`);
            return reply(503, { error: 'The assistant is not available right now, try again later' });
        }
        const parts = json?.candidates?.[0]?.content?.parts ?? [];
        return reply(200, { text: parts.map((part) => part.text ?? '').join('') });
    } catch {
        return reply(503, { error: 'Gemini did not answer in time' });
    }
}
