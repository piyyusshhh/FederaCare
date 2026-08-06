import {
  ShowcaseSection,
  Specimen,
  SpecimenSurface,
  Swatch,
  SwatchGrid,
} from './showcase';

/**
 * Only semantic roles are shown, and only semantic roles exist as utilities.
 *
 * The Tier 1 primitives (`--royal-600`, `--emerald-400`, ...) are deliberately
 * not exposed to Tailwind. If `bg-royal-600` were available, it would be used,
 * and every such use is a component that cannot re-theme and will not invert
 * correctly in dark mode. Withholding them is what makes the two-tier system
 * hold in practice rather than only in documentation.
 */

const BRAND_ROLES = [
  ['bg-primary', 'primary', 'Primary actions, active nav, brand emphasis'],
  [
    'bg-brand-secondary',
    'brand-secondary',
    'Second voice: alt charts, secondary emphasis',
  ],
  ['bg-brand-accent', 'brand-accent', 'Accent: live state, model output, highlights'],
  ['bg-brand-accent-subtle', 'brand-accent-subtle', 'Tinted accent background'],
] as const;

const SURFACE_ROLES = [
  ['bg-background', 'background', 'The page itself'],
  ['bg-card', 'card', 'Raised surfaces: cards, panels, popovers'],
  ['bg-muted', 'muted', 'Recessed fills: table headers, inert blocks'],
  ['bg-secondary', 'secondary', 'Quiet button and control fills'],
  ['bg-accent', 'accent', 'Hover tint for interactive rows and items'],
  ['bg-border', 'border', 'Hairlines and dividers'],
] as const;

const TEXT_ROLES = [
  ['bg-foreground', 'foreground', 'Primary text'],
  ['bg-muted-foreground', 'muted-foreground', 'Secondary text, captions, placeholders'],
  ['bg-ring', 'ring', 'Focus indicator'],
  ['bg-input', 'input', 'Control borders'],
] as const;

const STATUS_ROLES = [
  ['bg-success', 'success', 'Completed, healthy, verified'],
  ['bg-warning', 'warning', 'Degraded, pending review'],
  ['bg-info', 'info', 'Neutral system messaging'],
  ['bg-destructive', 'destructive', 'Failed, rejected, destructive'],
  ['bg-success-subtle', 'success-subtle', 'Tinted success background'],
  ['bg-warning-subtle', 'warning-subtle', 'Tinted warning background'],
  ['bg-info-subtle', 'info-subtle', 'Tinted info background'],
  ['bg-destructive-subtle', 'destructive-subtle', 'Tinted error background'],
] as const;

const CHART_ROLES = [
  ['bg-chart-1', 'chart-1', 'Series 1 — royal'],
  ['bg-chart-2', 'chart-2', 'Series 2 — cyan'],
  ['bg-chart-3', 'chart-3', 'Series 3 — indigo'],
  ['bg-chart-4', 'chart-4', 'Series 4 — emerald'],
  ['bg-chart-5', 'chart-5', 'Series 5 — amber'],
] as const;

function RoleGrid({ roles }: { roles: readonly (readonly [string, string, string])[] }) {
  return (
    <SpecimenSurface>
      <SwatchGrid>
        {roles.map(([className, token, usage]) => (
          <Swatch key={token} className={className} token={token} usage={usage} />
        ))}
      </SwatchGrid>
    </SpecimenSurface>
  );
}

export function ColorSection() {
  return (
    <ShowcaseSection
      id="color"
      title="Colour"
      description="Three brand hues and nothing else: royal blue for authority, indigo as a second voice, electric cyan as the single high-energy accent. Colours are authored in OKLCH, where lightness tracks perceived brightness, so contrast is decided while choosing a value rather than audited afterwards. Every pairing below clears WCAG AA."
    >
      <Specimen
        title="Brand"
        note="Primary carries actions. Accent is scarce on purpose — it means live data or model output, and loses that meaning the moment it decorates."
        className="block"
      >
        <RoleGrid roles={BRAND_ROLES} />
      </Specimen>

      <Specimen
        title="Surfaces"
        note="Light mode is an off-white page with white cards; dark mode inverts that relationship so elevation still reads. Note that shadcn's secondary and accent are neutral UI surfaces, not the brand's secondary and accent hues."
        className="block"
      >
        <RoleGrid roles={SURFACE_ROLES} />
      </Specimen>

      <Specimen title="Text and lines" className="block">
        <RoleGrid roles={TEXT_ROLES} />
      </Specimen>

      <Specimen
        title="Status"
        note="Each role has a solid form for filled surfaces and a subtle form for badges and banners. Solid amber always pairs with dark text — amber cannot reach 4.5:1 against white at any usable saturation."
        className="block"
      >
        <RoleGrid roles={STATUS_ROLES} />
      </Specimen>

      <Specimen
        title="Data visualisation"
        note="Ordered so the first two series are the most separable, because most charts only ever plot two."
        className="block"
      >
        <RoleGrid roles={CHART_ROLES} />
      </Specimen>
    </ShowcaseSection>
  );
}
