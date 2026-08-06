'use client';

import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';

import { LoadingState } from '@/components/feedback/loading-state';
import { ROUTES } from '@/constants/routes';

import { useAuthStore } from '../store/auth-store';
import { isTokenExpired } from '../utils/jwt';

interface RequireAuthProps {
  children: ReactNode;
}

/** Blocks dashboard routes until a valid session is present. */
export function RequireAuth({ children }: RequireAuthProps) {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const clearSession = useAuthStore((state) => state.clearSession);

  const isAuthenticated =
    Boolean(accessToken) && Boolean(accessToken && !isTokenExpired(accessToken));

  useEffect(() => {
    if (!hasHydrated) return;

    if (accessToken && isTokenExpired(accessToken)) {
      clearSession();
      router.replace(ROUTES.auth.login);
      return;
    }

    if (!accessToken) {
      router.replace(ROUTES.auth.login);
    }
  }, [accessToken, clearSession, hasHydrated, router]);

  if (!hasHydrated) {
    return (
      <LoadingState
        variant="page"
        title="Restoring session"
        description="Checking your secure credentials…"
      />
    );
  }

  if (!isAuthenticated) {
    return (
      <LoadingState
        variant="page"
        title="Redirecting"
        description="Taking you to sign in…"
      />
    );
  }

  return children;
}
