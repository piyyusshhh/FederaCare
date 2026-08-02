import type { ReactNode } from 'react';

/**
 * Shell for authenticated product routes.
 *
 * Stacks on small screens and becomes a row at `lg`, where a persistent
 * sidebar sized by `--spacing-sidebar` is inserted before `<main>`. Below that
 * breakpoint navigation becomes a drawer driven by `useUiStore`.
 *
 * The sidebar, top bar and route guard arrive in Sprint 1.2; the structure is
 * defined now so those pieces drop into a layout that already behaves
 * responsively and exposes the skip-link target.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col lg:flex-row">
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-content flex-1 px-gutter-sm py-6 md:px-gutter-md lg:px-gutter-lg"
      >
        {children}
      </main>
    </div>
  );
}
