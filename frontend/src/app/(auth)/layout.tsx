import type { ReactNode } from 'react';

import { Logo } from '@/components/common/logo';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { siteConfig } from '@/config/site';
import { AuthBrandPanel, RequireGuest } from '@/features/auth';

/**
 * Shell for unauthenticated routes (sign in, register, password recovery).
 *
 * `(auth)` is a route group: the parentheses keep it out of the URL, so this
 * layout applies to `/login` and `/register` without introducing an `/auth`
 * segment.
 *
 * Desktop uses a split composition — brand narrative on the left, form on the
 * right. Below `lg` the brand panel collapses and the mark stays in the form
 * column so mobile still reads as FederaCare.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <AuthBrandPanel />

      <div className="relative flex min-h-svh flex-col">
        <div className="absolute top-4 right-4 z-10 sm:top-6 sm:right-6">
          <ThemeToggle />
        </div>

        <div className="flex flex-1 flex-col justify-center px-page-sm py-12 sm:px-10 lg:px-12 xl:px-16">
          <div className="mb-8 lg:hidden">
            <Logo size="md" aria-label={siteConfig.name} />
          </div>

          <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-md">
            <RequireGuest>{children}</RequireGuest>
          </main>
        </div>
      </div>
    </div>
  );
}
