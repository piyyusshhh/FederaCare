import { FeatureGrid } from './_components/feature-grid';
import { LandingBackdrop } from './_components/landing-backdrop';
import { LandingHero } from './_components/landing-hero';
import { LandingNav } from './_components/landing-nav';

/**
 * Landing page.
 *
 * A server component that composes four pieces; only the animated ones cross
 * into the client, which keeps the page's JavaScript proportional to what
 * actually moves.
 *
 * `isolate` creates a stacking context so the backdrop's negative z-index
 * stays behind this page's content instead of escaping to sit behind the
 * document background, where it would be invisible.
 */
export default function HomePage() {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-x-hidden">
      <LandingBackdrop />
      <LandingNav />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <LandingHero />
        <FeatureGrid />
      </main>
    </div>
  );
}
