import {
  ActivityIcon,
  BellIcon,
  DatabaseIcon,
  LockIcon,
  NetworkIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from 'lucide-react';

import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';

import { ShowcaseSection, Specimen, SpecimenSurface, TokenLabel } from './showcase';

const ICON_SET = [
  [ShieldCheckIcon, 'Privacy'],
  [NetworkIcon, 'Federation'],
  [SparklesIcon, 'AI'],
  [DatabaseIcon, 'Data'],
  [UsersIcon, 'Hospitals'],
  [ActivityIcon, 'Metrics'],
  [LockIcon, 'Security'],
  [BellIcon, 'Alerts'],
] as const;

const ELEVATION = [
  ['shadow-flat', 'Flat', 'No lift. A hairline does the separating.'],
  ['shadow-low', 'Low', 'Resting cards, inputs, buttons.'],
  ['shadow-medium', 'Medium', 'Hovered cards, sticky headers.'],
  ['shadow-high', 'High', 'Popovers, menus, command palette.'],
  ['shadow-floating', 'Floating', 'Modals, dialogs, toasts.'],
] as const;

const RADIUS = [
  ['rounded-xs', 'xs', '4px', 'Tags, dense table chips'],
  ['rounded-sm', 'sm', '6px', 'Small controls'],
  ['rounded-md', 'md', '8px', 'Inputs, buttons, menu items'],
  ['rounded-lg', 'lg', '12px', 'Cards, panels, dialogs — the default'],
  ['rounded-xl', 'xl', '16px', 'Feature cards, media'],
  ['rounded-2xl', '2xl', '24px', 'Hero surfaces'],
  ['rounded-full', 'full', 'Pill', 'Badges, avatars, toggles'],
] as const;

const SPACING = [
  ['section', '64px', 'Between top-level page sections'],
  ['card', '24px', 'Internal padding of a card, panel or dialog'],
  ['form', '20px', 'Between fields in a form'],
  ['grid', '16px', 'Between items in a grid or card list'],
  ['component', '8px', 'Between adjacent controls — label and input, icon and text'],
] as const;

/** Renders each token at its true width, so the ratios are visible. */
const SPACING_WIDTH = {
  section: 'w-section',
  card: 'w-card',
  form: 'w-form',
  grid: 'w-grid',
  component: 'w-component',
} as const satisfies Record<(typeof SPACING)[number][0], string>;

const ICON_SIZES = [
  ['xs', ICON_SIZE.xs, 'Dense table chips'],
  ['sm', ICON_SIZE.sm, 'Pairs with text-small'],
  ['md', ICON_SIZE.md, 'The default — buttons, menu items'],
  ['lg', ICON_SIZE.lg, 'Section headers, nav items'],
  ['xl', ICON_SIZE.xl, 'Metric cards, feature callouts'],
  ['2xl', ICON_SIZE['2xl'], 'Empty states'],
] as const;

export function FoundationSection() {
  return (
    <ShowcaseSection
      id="foundation"
      title="Foundation"
      description="Elevation, radius, spacing and icons. These are the tokens that decide whether an interface feels considered or assembled — not because any one of them is noticeable, but because inconsistency in them is."
    >
      <Specimen
        title="Elevation"
        note="Five levels named for intent, so the question is how far off the page something sits rather than which size to pick. Each level is defined twice: on light surfaces depth is a soft tinted shadow; on dark surfaces that shadow is invisible, so depth comes from a heavier cast plus a light top edge. Toggle the theme to see it."
        className="block"
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ELEVATION.map(([className, name, usage]) => (
            <div key={className} className="flex flex-col gap-3">
              <div
                className={`flex h-28 items-center justify-center rounded-xl bg-card ring-1 ring-border ${className}`}
              >
                <span className="text-h4">{name}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <code className="font-mono text-caption">{className}</code>
                <span className="text-caption text-muted-foreground">{usage}</span>
              </div>
            </div>
          ))}
        </div>
      </Specimen>

      <Specimen
        title="Radius"
        note="Explicit steps rather than multiples of a base, because the useful jumps are not linear: input to card is a much larger move than badge to input."
        className="block"
      >
        <div className="grid grid-cols-2 gap-grid sm:grid-cols-4 lg:grid-cols-7">
          {RADIUS.map(([className, name, value, usage]) => (
            <div key={className} className="flex flex-col gap-3">
              <div
                className={`h-20 w-full bg-muted ring-1 ring-border ${className}`}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <code className="font-mono text-caption">
                  {name} · {value}
                </code>
                <span className="text-caption text-muted-foreground">{usage}</span>
              </div>
            </div>
          ))}
        </div>
      </Specimen>

      <Specimen
        title="Spacing"
        note="A 4px base scale, plus five named scopes. Nesting them produces the hierarchy: sections far apart, cards closer, controls close. Each works with every spacing utility — p-card, gap-grid, mt-section."
        className="block"
      >
        <SpecimenSurface className="flex flex-col gap-4">
          {SPACING.map(([name, value, usage]) => (
            <div key={name} className="flex items-center gap-4">
              <code className="w-28 shrink-0 font-mono text-caption">{name}</code>
              <div
                className={`h-3 shrink-0 rounded-xs bg-primary ${SPACING_WIDTH[name]}`}
                aria-hidden="true"
              />
              <span className="w-14 shrink-0 text-caption text-muted-foreground tabular-nums">
                {value}
              </span>
              <span className="min-w-0 truncate text-caption text-muted-foreground">
                {usage}
              </span>
            </div>
          ))}
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Icons"
        note="Lucide only. Size follows the text an icon sits with, not its container. Stroke is 1.75 rather than Lucide's default 2."
        className="block"
      >
        <SpecimenSurface className="flex flex-col gap-8">
          <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
            {ICON_SET.map(([Icon, label]) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-lg bg-muted/40 py-4 ring-1 ring-border/70"
              >
                <Icon
                  size={ICON_SIZE.lg}
                  strokeWidth={ICON_STROKE.default}
                  aria-hidden="true"
                  className="text-foreground"
                />
                <span className="text-caption text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-end gap-8 border-t border-border pt-6">
            {ICON_SIZES.map(([name, size, usage]) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <ShieldCheckIcon
                  size={size}
                  strokeWidth={
                    size >= ICON_SIZE.xl ? ICON_STROKE.light : ICON_STROKE.default
                  }
                  aria-hidden="true"
                />
                <code className="font-mono text-caption">
                  {name} · {size}px
                </code>
                <span className="max-w-28 text-center text-caption text-muted-foreground">
                  {usage}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-8 border-t border-border pt-6">
            <span className="inline-flex items-center gap-component text-small">
              <DatabaseIcon
                size={ICON_SIZE.sm}
                strokeWidth={ICON_STROKE.default}
                aria-hidden="true"
              />
              Paired with text-small
            </span>
            <span className="inline-flex items-center gap-component text-body">
              <BellIcon
                size={ICON_SIZE.md}
                strokeWidth={ICON_STROKE.default}
                aria-hidden="true"
              />
              Paired with text-body
            </span>
            <TokenLabel>gap-component</TokenLabel>
          </div>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
