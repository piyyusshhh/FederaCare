'use client';

import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';

import { ROUTES } from '@/constants/routes';
import { setAuthTokenProvider, setUnauthorizedHandler } from '@/services/http-client';

import { clearAuthSession, getAuthAccessToken, useAuthStore } from '../store/auth-store';

/**
 * Wires the HTTP client to the auth store and recovers from expired sessions.
 *
 * Must mount once near the root of the tree — after that every request picks
 * up the bearer token automatically, and a 401 with an attached token clears
 * local state and returns the user to sign-in.
 */
export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const setHasHydrated = useAuthStore((state) => state.setHasHydrated);

  useEffect(() => {
    setAuthTokenProvider(() => getAuthAccessToken());

    setUnauthorizedHandler(() => {
      clearAuthSession();
      const loginPath = ROUTES.auth.login;
      if (window.location.pathname !== loginPath) {
        const returnTo = `${window.location.pathname}${window.location.search}`;
        router.replace(`${loginPath}?next=${encodeURIComponent(returnTo)}`);
      }
    });

    // Persist middleware may have already rehydrated before this effect runs.
    if (useAuthStore.persist.hasHydrated()) {
      setHasHydrated(true);
    }

    return useAuthStore.persist.onFinishHydration(() => {
      setHasHydrated(true);
    });
  }, [router, setHasHydrated]);

  return children;
}
