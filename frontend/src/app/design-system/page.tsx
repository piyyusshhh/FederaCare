import { siteConfig } from '@/config/site';

import { BrandSection } from './_components/brand-section';
import { ColorSection } from './_components/color-section';
import { ComponentSection } from './_components/component-section';
import { DataSection } from './_components/data-section';
import { FormSection } from './_components/form-section';
import { FoundationSection } from './_components/foundation-section';
import { MotionSection } from './_components/motion-section';
import { OverlaySection } from './_components/overlay-section';
import { PatternSection } from './_components/pattern-section';
import { TypographySection } from './_components/typography-section';

/**
 * Living documentation for the design system.
 *
 * Renders the real components rather than pictures of them, so it fails in
 * exactly the same way the product would. Toggle the theme in the header to
 * audit both modes at once.
 */
export default function DesignSystemPage() {
  return (
    <div className="flex flex-col gap-20 lg:gap-24">
      <header className="flex max-w-3xl flex-col gap-5 border-b border-border/70 pb-12">
        <p className="text-label tracking-[0.08em] text-muted-foreground uppercase">
          {siteConfig.shortName} · Internal documentation
        </p>
        <h1 className="text-h1 tracking-[-0.025em]">Design System</h1>
        <p className="max-w-prose text-body-lg text-pretty text-muted-foreground">
          Production primitives for every FederaCare screen. Tokens are semantic and
          two-tier; components consume roles only. Use this page to verify light and dark
          themes, interaction states, and visual consistency before shipping.
        </p>
        <dl className="mt-2 grid gap-4 sm:grid-cols-3">
          {[
            ['Tokens', 'Colour, type, space, elevation'],
            ['Primitives', 'Controls, forms, overlays'],
            ['Patterns', 'Cards, tables, empty & loading'],
          ].map(([term, detail]) => (
            <div
              key={term}
              className="rounded-lg bg-card p-4 shadow-low ring-1 ring-border"
            >
              <dt className="text-small font-semibold">{term}</dt>
              <dd className="mt-1 text-caption text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </header>

      <BrandSection />
      <ColorSection />
      <TypographySection />
      <FoundationSection />
      <ComponentSection />
      <FormSection />
      <OverlaySection />
      <DataSection />
      <PatternSection />
      <MotionSection />
    </div>
  );
}
