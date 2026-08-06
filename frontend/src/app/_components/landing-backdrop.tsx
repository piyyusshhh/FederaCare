import { HeroNodeField } from './hero-node-field';

/**
 * Ambient backdrop for the landing page.
 *
 * Two layers: a soft radial wash (`pattern-glow`) and an ultra-subtle
 * connected-node field (`HeroNodeField`). Kept as a component rather than
 * classes on the page so stacking order and mask geometry stay in one place.
 *
 * A server component with no interactivity and no animation, so it costs
 * nothing beyond a paint. `aria-hidden` and `pointer-events-none` keep it out
 * of both the accessibility tree and the hit-testing path.
 */
export function LandingBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[52rem] pattern-glow" />
      <HeroNodeField />

      {/* Fades residual glow into the page before the feature grid begins. */}
      <div className="absolute inset-x-0 top-[38rem] h-56 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
