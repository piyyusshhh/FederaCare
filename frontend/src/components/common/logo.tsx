import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { siteConfig } from '@/config/site';
import { cn } from '@/utils/cn';

/**
 * FederaCare — Brand mark.
 *
 * ## The idea
 *
 * Three outer nodes arranged at 120°, each linked to a single solid core.
 *
 * That is federated learning as a silhouette: institutions that stay separate
 * (the hollow rings — data never leaves them) contribute to one shared model
 * (the filled core). Straight chords would read as a molecule or a hub-and-
 * spoke diagram from a textbook. Slightly bowed paths give the mark a sense of
 * orbit and keep the silhouette from collapsing into a Mercedes star at small
 * sizes.
 *
 * A monogram — even a clever one — asks the viewer to decode a letter. This
 * mark asks nothing: the shape *is* the product. That is why it is memorable.
 *
 * ## Why it survives at 16px
 *
 * Four circles and three short curves on a 32-unit grid. The outer rings are
 * stroked rather than filled so they stay optically lighter than the core,
 * which is what the eye needs to lock onto first. Nothing is thinner than
 * 2 units; nothing overlaps. At favicon size the curves read as short
 * connectors and the rings become dots — still a clear triad around a centre.
 *
 * ## Colour
 *
 * `mono` paints everything in `currentColor`. `brand` puts structure in
 * primary and the core in accent cyan — the aggregation point is the only
 * place colour earns its keep.
 */

/*
 * Geometry on a 32×32 grid, centre (16, 16).
 *
 * Outer nodes sit on a radius of 10.2 at −90°, 30°, and 150° — equilateral,
 * symmetrical about the vertical axis. Link control points are pulled
 * outward from the chord by ~1.6 units so the bow is felt without becoming
 * a smile.
 */
const OUTER_NODES = [
  { cx: 16, cy: 5.8 },
  { cx: 24.83, cy: 21.1 },
  { cx: 7.17, cy: 21.1 },
] as const;

/**
 * Quadratic curves from each outer node toward the core.
 * Endpoints stop short of both fills so strokes never collide with nodes.
 * Control points are pulled ~2.4 units off the chord — enough that the bow
 * is felt at 28px, not so much that the mark reads as a smile or a propeller.
 */
const LINKS = [
  'M16 8.6 Q18.4 11.4 16 13.2',
  'M22.9 19.7 Q18.6 19.4 17.6 16.9',
  'M9.1 19.7 Q13.4 19.4 14.4 16.9',
] as const;

const logoMarkVariants = cva('shrink-0', {
  variants: {
    size: {
      xs: 'size-4',
      sm: 'size-5',
      md: 'size-7',
      lg: 'size-9',
      xl: 'size-12',
    },
  },
  defaultVariants: { size: 'md' },
});

interface LogoMarkProps
  extends Omit<ComponentProps<'svg'>, 'children'>, VariantProps<typeof logoMarkVariants> {
  /**
   * `brand` uses the two-colour treatment. `mono` renders entirely in
   * `currentColor` — required on coloured fills, in print, and anywhere the
   * mark sits inside a run of text.
   */
  variant?: 'brand' | 'mono';
}

/**
 * The icon-only mark. This is also the favicon source; `app/icon.svg` is a
 * standalone copy of the same geometry.
 *
 * Decorative by default. When the mark is the only content of a link or
 * button, give that element an accessible name rather than labelling the SVG.
 */
export function LogoMark({
  variant = 'brand',
  size,
  className,
  ...props
}: LogoMarkProps) {
  const isMono = variant === 'mono';

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn(logoMarkVariants({ size }), className)}
      {...props}
    >
      {/* Links first so nodes sit on top of their endpoints. */}
      <g
        strokeWidth={1.75}
        strokeLinecap="round"
        className={isMono ? 'stroke-current' : 'stroke-primary'}
      >
        {LINKS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* Local institutions — hollow, so they never look merged with the core. */}
      <g
        strokeWidth={2}
        className={isMono ? 'fill-none stroke-current' : 'fill-none stroke-primary'}
      >
        {OUTER_NODES.map((node) => (
          <circle key={`${node.cx}-${node.cy}`} cx={node.cx} cy={node.cy} r={2.6} />
        ))}
      </g>

      {/* Shared model — the only solid fill, and the only accent. */}
      <circle
        cx={16}
        cy={16}
        r={3.4}
        className={isMono ? 'fill-current' : 'fill-brand-accent'}
      />
    </svg>
  );
}

const logoVariants = cva('inline-flex items-center text-foreground', {
  variants: {
    orientation: {
      horizontal: 'flex-row gap-2.5',
      stacked: 'flex-col gap-3 text-center',
    },
    size: {
      sm: 'text-body font-semibold tracking-[-0.022em]',
      md: 'text-h4 font-semibold tracking-[-0.024em]',
      lg: 'text-h2 font-semibold tracking-[-0.03em]',
    },
  },
  defaultVariants: { orientation: 'horizontal', size: 'md' },
});

/** Mark sizes that keep the wordmark's cap-height in proportion. */
const MARK_SIZE_FOR_LOGO = {
  sm: 'sm',
  md: 'md',
  lg: 'xl',
} as const satisfies Record<'sm' | 'md' | 'lg', NonNullable<LogoMarkProps['size']>>;

interface LogoProps
  extends Omit<ComponentProps<'span'>, 'children'>, VariantProps<typeof logoVariants> {
  variant?: LogoMarkProps['variant'];
  /** Adds the positioning line beneath the wordmark. Stacked lockups only. */
  showTagline?: boolean;
}

/**
 * The full lockup: mark plus wordmark.
 *
 * The wordmark is live text rather than outlined paths, so it stays crisp at
 * any zoom, respects the user's font settings, is selectable and searchable,
 * and costs nothing extra to download — the typeface is already loaded. It
 * also means the lockup re-themes automatically.
 *
 * Tracking tightens as the lockup grows, matching the type scale's own
 * behaviour. The name is set as one word in a single weight — splitting it
 * into "Federa" + "Care" is the reason so many SaaS wordmarks look alike.
 */
export function Logo({
  variant = 'brand',
  orientation,
  size = 'md',
  showTagline = false,
  className,
  ...props
}: LogoProps) {
  return (
    <span className={cn(logoVariants({ orientation, size }), className)} {...props}>
      <LogoMark variant={variant} size={MARK_SIZE_FOR_LOGO[size ?? 'md']} />

      {showTagline && orientation === 'stacked' ? (
        <span className="flex flex-col gap-1">
          <span>{siteConfig.name}</span>
          <span className="text-caption font-normal tracking-normal text-muted-foreground">
            {siteConfig.tagline}
          </span>
        </span>
      ) : (
        <span>{siteConfig.name}</span>
      )}
    </span>
  );
}
