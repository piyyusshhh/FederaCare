/**
 * The first focusable element on every page.
 *
 * Keyboard and screen-reader users would otherwise have to tab through the
 * entire sidebar and header on every navigation before reaching the content.
 * WCAG 2.2 lists this as a level-A requirement (2.4.1 Bypass Blocks).
 *
 * The link stays in the accessibility tree at all times and is positioned
 * off-screen until focused; `sr-only` alone would keep it unreachable for
 * sighted keyboard users, who need to see where focus has landed.
 */
export function SkipToContent({ targetId = 'main-content' }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only rounded-md bg-primary px-4 py-2 text-body-sm font-medium text-primary-foreground shadow-lg focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:ring-ring"
    >
      Skip to main content
    </a>
  );
}
