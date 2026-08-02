'use client';

import { RotateCcwIcon } from 'lucide-react';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { isDevelopment } from '@/config/env';

/**
 * Route-level error boundary.
 *
 * Next.js renders this in place of the failed segment while keeping the root
 * layout mounted, so navigation and chrome survive a crash in one screen.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Placeholder for the error-reporting client (Sentry or equivalent). The
    // `digest` is the only handle on a production stack trace, since React
    // strips server error messages before they reach the browser.
    console.error('Unhandled route error', { digest: error.digest, error });
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-svh w-full max-w-prose flex-col justify-center px-gutter-sm text-center"
    >
      <p className="text-overline text-muted-foreground uppercase">Unexpected error</p>
      <h1 className="mt-2 text-heading-lg">Something went wrong</h1>
      <p className="mt-3 text-body-md text-muted-foreground">
        The page could not be displayed. Retrying will re-render this section without
        reloading the application.
      </p>

      {isDevelopment ? (
        <pre className="mt-6 overflow-x-auto rounded-lg bg-muted p-4 text-left text-caption text-muted-foreground">
          {error.message}
        </pre>
      ) : null}

      {error.digest ? (
        <p className="mt-4 font-mono text-caption text-muted-foreground">
          Reference: {error.digest}
        </p>
      ) : null}

      <div className="mt-8 flex justify-center">
        <Button size="lg" onClick={reset}>
          <RotateCcwIcon aria-hidden="true" />
          Try again
        </Button>
      </div>
    </main>
  );
}
