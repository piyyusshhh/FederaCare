/**
 * FederaCare — Icon system.
 *
 * Lucide is the only icon set in the product. Mixing families is immediately
 * visible: stroke weights, corner radii and optical sizes never match, and the
 * interface starts to look assembled from parts.
 *
 * ## Rules
 *
 * **Size follows the text it sits with, not the container.** An icon beside
 * `text-small` uses `sm`; beside `text-body` it uses `md`. Matching the
 * cap-height is what makes the pair read as one unit.
 *
 * **Stroke width is 1.75, not Lucide's default of 2.** At the sizes used here
 * a 2px stroke reads as heavy and slightly crude; 1.75 is noticeably calmer
 * while staying legible at 16px. Larger display icons drop to 1.5.
 *
 * **Icons are decorative unless they are the only content.** An icon next to a
 * label adds nothing for a screen reader, so it takes `aria-hidden`. An
 * icon-only button needs an accessible name instead — see the examples below.
 *
 * **Gap is `component` spacing (8px).** Icon and label belong to each other;
 * anything wider breaks the association.
 *
 * @example Decorative icon beside a label
 * ```tsx
 * <span className="inline-flex items-center gap-component">
 *   <ShieldIcon size={ICON_SIZE.md} strokeWidth={ICON_STROKE.default} aria-hidden />
 *   Encrypted
 * </span>
 * ```
 *
 * @example Icon as the only content
 * ```tsx
 * <Button size="icon" aria-label="Open settings">
 *   <SettingsIcon aria-hidden />
 * </Button>
 * ```
 */

/**
 * Icon sizes in pixels, paired with the type step they accompany.
 *
 * The values are all multiples of 2 and land on the 4px grid so icons stay
 * pixel-aligned and never render half-sharp.
 */
export const ICON_SIZE = {
  /** 12px — dense table chips, inline badge affordances. */
  xs: 12,
  /** 14px — pairs with `text-small` and `text-caption`. */
  sm: 14,
  /** 16px — the default. Pairs with `text-body`, buttons and menu items. */
  md: 16,
  /** 20px — pairs with `text-h4`, section headers, nav items. */
  lg: 20,
  /** 24px — feature callouts, metric cards. */
  xl: 24,
  /** 32px — empty states and other standalone illustrative use. */
  '2xl': 32,
} as const;

export type IconSize = keyof typeof ICON_SIZE;

/**
 * Stroke widths.
 *
 * Lucide scales stroke with the icon by default, so a 32px icon at width 2
 * renders visually heavier than a 16px one. Stepping the width down as the
 * icon grows keeps the optical weight constant across sizes.
 */
export const ICON_STROKE = {
  /** 1.5 — icons at `xl` and above, where 1.75 starts to look chunky. */
  light: 1.5,
  /** 1.75 — the default for every icon from `xs` to `lg`. */
  default: 1.75,
  /** 2 — active navigation and other states that must read as emphasised. */
  strong: 2,
} as const;

export type IconStroke = keyof typeof ICON_STROKE;

/**
 * Props to spread onto a Lucide icon so it inherits the house defaults.
 *
 * @example
 * ```tsx
 * <ActivityIcon {...ICON_DEFAULTS} className="text-primary" />
 * ```
 */
export const ICON_DEFAULTS = {
  size: ICON_SIZE.md,
  strokeWidth: ICON_STROKE.default,
  'aria-hidden': true,
} as const;
