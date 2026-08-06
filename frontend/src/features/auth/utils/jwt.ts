import type { AuthUser } from '@/types/api';

interface JwtClaims {
  id: number;
  sub: string;
  role: string;
  exp: number;
}

function decodeBase64Url(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const base64 = padded + '='.repeat(padLength);
  return atob(base64);
}

/**
 * Reads the JWT payload without verifying the signature.
 *
 * Signature checks belong on the server. The client only needs claims for
 * optimistic UI (email, role, expiry) — every privileged call still goes
 * through the API, which rejects a forged token.
 */
export function decodeAccessToken(token: string): AuthUser | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) return null;

    const claims = JSON.parse(decodeBase64Url(payload)) as Partial<JwtClaims>;

    if (
      typeof claims.id !== 'number' ||
      typeof claims.sub !== 'string' ||
      typeof claims.role !== 'string'
    ) {
      return null;
    }

    return {
      id: claims.id,
      email: claims.sub,
      role: claims.role,
    };
  } catch {
    return null;
  }
}

export function getTokenExpiry(token: string): number | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) return null;

    const claims = JSON.parse(decodeBase64Url(payload)) as { exp?: number };
    return typeof claims.exp === 'number' ? claims.exp : null;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string, skewSeconds = 30): boolean {
  const exp = getTokenExpiry(token);
  if (exp === null) return true;
  return Date.now() >= (exp - skewSeconds) * 1000;
}
