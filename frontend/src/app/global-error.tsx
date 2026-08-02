'use client';

import '@/styles/globals.css';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';

/**
 * Last-resort boundary for failures in the root layout itself.
 *
 * Because the root layout is what crashed, this component replaces the entire
 * document and must render its own `<html>` and `<body>`. That also means the
 * stylesheet imported by the root layout is gone, so it is imported again here
 * — without it this screen would render as unstyled HTML.
 *
 * The `next-themes` script does not run either, so this always renders in the
 * light theme. That is an acceptable trade for a screen the user should see
 * approximately never.
 */
export default function GlobalError({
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
    console.error('Fatal application error', { digest: error.digest, error });
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-svh antialiased">
        <main className="mx-auto flex min-h-svh w-full max-w-prose flex-col justify-center px-gutter-sm text-center">
          <h1 className="text-heading-lg">FederaCare could not start</h1>
          <p className="mt-3 text-body-md text-muted-foreground">
            A fatal error prevented the application from loading. Please reload the page.
            If the problem persists, contact your administrator.
          </p>

          {error.digest ? (
            <p className="mt-4 font-mono text-caption text-muted-foreground">
              Reference: {error.digest}
            </p>
          ) : null}

          <div className="mt-8 flex justify-center">
            <Button size="lg" onClick={reset}>
              Reload application
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
