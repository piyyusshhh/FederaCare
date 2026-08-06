'use client';

import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';

import { LoadingState } from '@/components/feedback/loading-state';
import { ROUTES } from '@/constants/routes';

import { useAuthStore } from '../store/auth-store';
import { isTokenExpired } from '../utils/jwt';

interface RequireGuestProps {
  children: ReactNode;
}

/**
 * Sends authenticated users away from sign-in / register flows.
 *
 * Children render immediately so the form is present in the SSR HTML and the
 * first paint. The redirect only kicks in after the persisted session has
 * rehydrated and a valid token is present.
 */
export function RequireGuest({ children }: RequireGuestProps) {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);

  const isAuthenticated =
    Boolean(accessToken) && Boolean(accessToken && !isTokenExpired(accessToken));

  useEffect(() => {
    if (!hasHydrated) return;
    if (isAuthenticated) {
      router.replace(ROUTES.dashboard.root);
    }
  }, [hasHydrated, isAuthenticated, router]);

  if (hasHydrated && isAuthenticated) {
    return (
      <LoadingState
        variant="page"
        title="Already signed in"
        description="Taking you to your workspace…"
      />
    );
  }

  return children;
}
