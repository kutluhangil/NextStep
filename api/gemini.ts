// Server-side Gemini proxy: the API key stays in Vercel (GEMINI_API_KEY) and never reaches the browser.
const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
const MAX_CHARS = 24_000;

type Part = { text?: unknown };
type Content = { role?: unknown; parts?: Part[] };

function clean(contents: unknown): { role?: string; parts: { text: string }[] }[] | null {
  if (!Array.isArray(contents) || contents.length === 0 || contents.length > 40) return null;
  let size = 0;
  const out = [];
  for (const c of contents as Content[]) {
    if (!Array.isArray(c?.parts)) return null;
    const parts = c.parts.map((p) => ({ text: String(p?.text ?? "") }));
    size += parts.reduce((n, p) => n + p.text.length, 0);
    out.push({ ...(c.role === "user" || c.role === "model" ? { role: c.role } : {}), parts });
  }
  return size > MAX_CHARS ? null : out;
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "Gemini is not configured" });

  const contents = clean(req.body?.contents);
  if (!contents) return res.status(400).json({ error: "Invalid request" });

  try {
    const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents }),
      signal: AbortSignal.timeout(30_000),
    });
    const json = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(502).json({ error: json?.error?.message ?? `Gemini error ${upstream.status}` });
    const text = json?.candidates?.[0]?.content?.parts?.map((p: Part) => p.text ?? "").join("") ?? "";
    return res.status(200).json({ text });
  } catch {
    return res.status(504).json({ error: "Gemini did not answer in time" });
  }
}
