import type { ReactNode } from 'react';

import { ThemeToggle } from '@/components/common/theme-toggle';

/**
 * Shell for unauthenticated routes (sign in, register, password recovery).
 *
 * `(auth)` is a route group: the parentheses keep it out of the URL, so this
 * layout applies to `/login` and `/register` without introducing an `/auth`
 * segment. That is what makes it possible to give a set of pages a shared
 * shell purely for organisational reasons.
 *
 * Screens for this group arrive in Sprint 1.2.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center px-gutter-sm py-12">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <main id="main-content" tabIndex={-1} className="w-full max-w-sm">
        {children}
      </main>
    </div>
  );
}
