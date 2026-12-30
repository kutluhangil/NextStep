// Checks Firebase ID tokens against Google's public keys, so no service account is needed.
import { createPublicKey, verify, type JsonWebKey } from 'node:crypto';

const KEYS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const HOUR = 3_600_000;

export type SigningKey = JsonWebKey & { kid: string };
export interface Account { uid: string; email: string; verified: boolean }

async function googleKeys(): Promise<SigningKey[]> {
  const response = await fetch(KEYS_URL, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`Google keys: ${response.status}`);
  return ((await response.json()) as { keys: SigningKey[] }).keys;
}

export function createTokenCheck(projectId: string, loadKeys = googleKeys) {
  let cache: { at: number; keys: SigningKey[] } = { at: 0, keys: [] };
  const findKey = async (kid: unknown) => {
    const age = Date.now() - cache.at;
    const known = cache.keys.find((key) => key.kid === kid);
    // An unknown key may be a new one, but asking again is limited to once a minute.
    if (age > HOUR || (!known && age > 60_000)) cache = { at: Date.now(), keys: await loadKeys() };
    return cache.keys.find((key) => key.kid === kid);
  };

  return async (token: string): Promise<Account | null> => {
    const [head, body, signature, extra] = token.split('.');
    if (!head || !body || !signature || extra !== undefined) return null;
    let header, claims;
    try {
      header = JSON.parse(Buffer.from(head, 'base64url').toString());
      claims = JSON.parse(Buffer.from(body, 'base64url').toString());
    } catch {
      return null;
    }
    const now = Date.now() / 1000;
    if (header?.alg !== 'RS256' || claims?.aud !== projectId || claims.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!(claims.exp > now) || !(claims.iat <= now + 60) || typeof claims.sub !== 'string' || !claims.sub) return null;
    const key = await findKey(header.kid);
    if (!key || !verify('RSA-SHA256', Buffer.from(`${head}.${body}`), createPublicKey({ key, format: 'jwk' }), Buffer.from(signature, 'base64url'))) return null;
    return { uid: claims.sub, email: typeof claims.email === 'string' ? claims.email : '', verified: claims.email_verified === true };
  };
}
