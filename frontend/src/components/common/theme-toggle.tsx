'use client';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';

/**
 * Switches between the light and dark themes.
 *
 * Both icons are always rendered and swapped with the `dark:` variant rather
 * than branching on the current theme during render. Branching would produce a
 * hydration mismatch — the server has no way to know the visitor's stored
 * preference — and the usual workaround (render nothing until mounted) causes
 * a visible pop-in on every page load.
 *
 * The theme is therefore only read inside the click handler, where the
 * resolved value is available and no markup depends on it.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <SunIcon className="dark:hidden" aria-hidden="true" />
      <MoonIcon className="hidden dark:block" aria-hidden="true" />
      <span className="sr-only">Toggle between light and dark theme</span>
    </Button>
  );
}
