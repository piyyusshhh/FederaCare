import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { type ApiError, toApiError } from '@/services/api-error';

/**
 * Teaches TanStack Query the project's error and meta types.
 *
 * Without this, `error` is typed as `Error` at every call site and `meta` is
 * an untyped record. Registering them here makes `error.kind` available
 * everywhere and turns a typo in a meta flag into a compile error.
 */
declare module '@tanstack/react-query' {
  interface Register {
    defaultError: ApiError;
    queryMeta: QueryMeta;
    mutationMeta: QueryMeta;
  }
}

export interface QueryMeta extends Record<string, unknown> {
  /**
   * Opt out of the global error toast when a screen renders the failure
   * inline (an inline empty state plus a toast is duplicate noise).
   */
  suppressGlobalError?: boolean;
}

/** A minute of freshness stops tab switches from re-fetching a dashboard. */
const DEFAULT_STALE_TIME_MS = 60_000;
const DEFAULT_GC_TIME_MS = 5 * 60_000;
const MAX_RETRIES = 2;

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES) {
    return false;
  }

  // Retrying a 404 or a validation failure just delays the error the user
  // already needs to see; only transient failures are worth another attempt.
  return toApiError(error).isRetryable;
}

function reportError(error: unknown, meta: QueryMeta | undefined): void {
  if (meta?.suppressGlobalError) {
    return;
  }

  const apiError = toApiError(error);

  // A cancelled request is normal control flow (unmount, superseded search).
  // A 401 is already handled by the session layer's redirect.
  if (apiError.kind === 'canceled' || apiError.kind === 'unauthorized') {
    return;
  }

  toast.error(apiError.message);
}

/**
 * Builds a fresh `QueryClient`.
 *
 * This is a factory rather than a module-level singleton on purpose. On the
 * server a shared client would leak one user's cached data into another user's
 * request; in the browser the provider creates exactly one instance per app
 * mount. See `providers/query-provider.tsx`.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        gcTime: DEFAULT_GC_TIME_MS,
        retry: shouldRetry,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
      },
      mutations: {
        // A mutation is rarely idempotent; a silent retry can double-book an
        // appointment or duplicate a record.
        retry: false,
      },
    },
    queryCache: new QueryCache({
      onError: (error, query) => reportError(error, query.meta),
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) =>
        reportError(error, mutation.meta),
    }),
  });
}
