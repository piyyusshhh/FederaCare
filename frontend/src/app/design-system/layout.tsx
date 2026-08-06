import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { Logo } from '@/components/common/logo';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { isProduction } from '@/config/env';

export const metadata: Metadata = {
  title: 'Design System',
  description: 'Living documentation for the FederaCare design system.',
};

const SECTIONS = [
  ['brand', 'Brand'],
  ['color', 'Colour'],
  ['typography', 'Typography'],
  ['foundation', 'Foundation'],
  ['components', 'Controls'],
  ['forms', 'Forms'],
  ['overlays', 'Overlays'],
  ['data', 'Data'],
  ['patterns', 'Patterns'],
  ['motion', 'Motion'],
] as const;

/**
 * Internal documentation route.
 *
 * The gate lives in the layout rather than the page so it covers the whole
 * segment, including anything added later. It is a `notFound()` rather than a
 * redirect because the route genuinely does not exist in production — a 404
 * leaks nothing about what is behind it.
 */
export default function DesignSystemLayout({ children }: { children: ReactNode }) {
  if (isProduction) {
    notFound();
  }

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-header max-w-content items-center justify-between gap-6 px-page-sm md:px-page-lg">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <Badge variant="outline" className="hidden sm:inline-flex">
              Design System
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-caption text-muted-foreground md:block">
              Internal documentation
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-content gap-14 px-page-sm py-14 md:px-page-lg md:py-16">
        <nav
          aria-label="Design system sections"
          className="sticky top-[calc(var(--spacing-header)+2.5rem)] hidden h-fit w-48 shrink-0 xl:block"
        >
          <p className="mb-3 px-3 text-label tracking-[0.08em] text-muted-foreground uppercase">
            Contents
          </p>
          <ul className="flex flex-col gap-0.5 border-l border-border/70">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="-ml-px block border-l border-transparent py-1.5 pr-3 pl-3.5 text-small text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-none"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
