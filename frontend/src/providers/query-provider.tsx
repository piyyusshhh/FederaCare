'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import { type ReactNode, useState } from 'react';

import { env } from '@/config/env';
import { createQueryClient } from '@/lib/query-client';

/**
 * Loaded through `next/dynamic` so the devtools bundle is fetched only when
 * the flag is enabled, and never ships to production users.
 */
const QueryDevtools = dynamic(
  () =>
    import('@tanstack/react-query-devtools').then((mod) => ({
      default: mod.ReactQueryDevtools,
    })),
  { ssr: false },
);

interface QueryProviderProps {
  children: ReactNode;
}

/**
 * Server-state layer for the whole application.
 *
 * The client is created inside `useState` rather than at module scope for two
 * reasons. On the server, a module-level client is shared across concurrent
 * requests and would serve one user's cached data to another. In the browser,
 * creating it during render would produce a brand-new cache on every re-render,
 * silently discarding everything that had been fetched.
 *
 * `useState` with an initialiser gives exactly one instance per app mount.
 */
export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {env.NEXT_PUBLIC_ENABLE_QUERY_DEVTOOLS ? <QueryDevtools /> : null}
    </QueryClientProvider>
  );
}
