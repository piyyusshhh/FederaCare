import { ActivityIcon } from 'lucide-react';

import { ThemeToggle } from '@/components/common/theme-toggle';
import { env, isProduction } from '@/config/env';
import { siteConfig } from '@/config/site';

/**
 * Entry point of the application.
 *
 * Intentionally minimal: the product surfaces arrive in later sprints. What
 * this page does provide is an end-to-end check that the foundation works —
 * the design tokens resolve, both themes render, the font pipeline is wired,
 * and the provider tree mounts without hydration warnings.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-header items-center justify-between border-b border-border/60 px-gutter-sm md:px-gutter-lg">
        <div className="flex items-center gap-2">
          <ActivityIcon className="size-5 text-primary" aria-hidden="true" />
          <span className="text-heading-sm">{siteConfig.shortName}</span>
        </div>

        <div className="flex items-center gap-2">
          {isProduction ? null : (
            <span className="rounded-md bg-warning-subtle px-2 py-1 text-overline text-warning-subtle-foreground uppercase">
              {env.NEXT_PUBLIC_ENVIRONMENT}
            </span>
          )}
          <ThemeToggle />
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-prose flex-1 flex-col justify-center px-gutter-sm py-16 md:px-gutter-lg"
      >
        <h1 className="text-display-sm md:text-display-md">{siteConfig.name}</h1>
        <p className="mt-4 text-body-lg text-muted-foreground">
          {siteConfig.description}
        </p>
      </main>
    </div>
  );
}
