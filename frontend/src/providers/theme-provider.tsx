'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ComponentProps, ReactNode } from 'react';

import { STORAGE_KEYS } from '@/constants/storage-keys';

type NextThemesProviderProps = ComponentProps<typeof NextThemesProvider>;

interface ThemeProviderProps extends Partial<NextThemesProviderProps> {
  children: ReactNode;
}

/**
 * Light/dark theming.
 *
 * `next-themes` injects a tiny blocking script before first paint that applies
 * the stored theme class to `<html>`. That is what prevents the white flash a
 * naive `useEffect`-based toggle produces on every page load in dark mode.
 *
 * - `attribute="class"` matches the `@custom-variant dark (&:is(.dark *))`
 *   rule in `styles/globals.css`.
 * - `defaultTheme="system"` respects the operating-system preference until the
 *   user makes an explicit choice.
 * - `disableTransitionOnChange` suppresses transitions for the duration of the
 *   switch, so colours swap instantly instead of every element cross-fading
 *   at a slightly different rate.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      storageKey={STORAGE_KEYS.theme}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
