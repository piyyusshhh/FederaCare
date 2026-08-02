'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Loaded as a dynamic import rather than a static one. Importing
 * `domAnimation` directly would place the animation engine in the initial
 * chunk, which is exactly what `LazyMotion` exists to avoid; as a promise it
 * is fetched after hydration, off the critical path.
 */
const loadDomAnimationFeatures = () =>
  import('framer-motion').then((mod) => mod.domAnimation);

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Animation foundation.
 *
 * `LazyMotion` with the DOM animation feature set loads roughly 15kB instead
 * of Framer Motion's full ~34kB bundle. Components animate with the `m`
 * primitives instead of `motion`, which keeps the unused layout-projection and
 * drag engines out of the bundle entirely — `strict` turns any accidental use
 * of the heavyweight `motion` component into a runtime error during
 * development.
 *
 * `reducedMotion="user"` is the accessibility guarantee: when the operating
 * system requests reduced motion, Framer Motion skips transform and opacity
 * animations automatically, so no individual component has to remember to
 * check. This complements the CSS-level fallback in `styles/base.css`.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={loadDomAnimationFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
