export interface GeminiContent {
    role?: 'user' | 'model';
    parts: { text: string }[];
}

// Talks to our own /api/gemini function; the key lives on the server, not in this bundle.
export async function generateWithGemini(contents: GeminiContent[]): Promise<string> {
    const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json?.error ?? `API error ${res.status}`);
    return json.text ?? '';
}
