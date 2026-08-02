'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query.
 *
 * Use this only for behaviour that cannot be expressed in CSS — swapping a
 * dialog for a bottom sheet, or virtualising a table on desktop only. Purely
 * visual differences belong in Tailwind's responsive variants, which cost
 * nothing at runtime and are correct during server rendering.
 *
 * Built on `useSyncExternalStore` rather than `useEffect` + `useState` so React
 * reads the value through its concurrent-safe path. The server snapshot is
 * `false`, meaning the first paint always assumes the smaller layout: a
 * mobile-first default degrades gracefully, whereas guessing "desktop" would
 * flash a layout the device cannot show.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener('change', onStoreChange);

      return () => mediaQueryList.removeEventListener('change', onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
