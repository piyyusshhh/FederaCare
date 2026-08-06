import { STORAGE_KEYS } from '@/constants/storage-keys';

/**
 * Dual-backed storage for the auth session.
 *
 * "Remember me" writes to `localStorage` so the session survives browser
 * restarts. Without it we use `sessionStorage`, which clears when the tab
 * closes — the usual enterprise expectation for shared workstations.
 */
export const authSessionStorage = {
  getItem(name: string): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(name) ?? sessionStorage.getItem(name);
  },

  setItem(name: string, value: string): void {
    if (typeof window === 'undefined') return;

    try {
      const parsed = JSON.parse(value) as { state?: { rememberMe?: boolean } };
      const remember = Boolean(parsed.state?.rememberMe);

      if (remember) {
        localStorage.setItem(name, value);
        sessionStorage.removeItem(name);
      } else {
        sessionStorage.setItem(name, value);
        localStorage.removeItem(name);
      }
    } catch {
      sessionStorage.setItem(name, value);
      localStorage.removeItem(name);
    }
  },

  removeItem(name: string): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(name);
    sessionStorage.removeItem(name);
  },
} as const;

export const AUTH_SESSION_KEY = STORAGE_KEYS.authSession;
