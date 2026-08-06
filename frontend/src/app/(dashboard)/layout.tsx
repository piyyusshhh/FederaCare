import type { ReactNode } from 'react';

import { RequireAuth } from '@/features/auth';

/**
 * Shell for authenticated product routes.
 *
 * Stacks on small screens and becomes a row at `lg`, where a persistent
 * sidebar sized by `--spacing-sidebar` is inserted before `<main>`. Below that
 * breakpoint navigation becomes a drawer driven by `useUiStore`.
 *
 * The sidebar and top bar arrive in a later sprint; route protection is live
 * now so unauthenticated visitors cannot linger on product URLs.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <div className="flex min-h-svh flex-col lg:flex-row">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-content flex-1 px-page-sm py-6 md:px-page-md lg:px-page-lg"
        >
          {children}
        </main>
      </div>
    </RequireAuth>
  );
}
