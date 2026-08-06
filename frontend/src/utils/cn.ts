import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Custom scale steps that tailwind-merge cannot infer.
 *
 * tailwind-merge resolves conflicts by pattern, not by reading the Tailwind
 * config, so it only recognises the stock t-shirt scale (`xs`, `sm`, `lg`, …).
 * Anything it does not recognise after `text-` or `shadow-` falls through to
 * the *colour* group, because `text-<colour>` and `shadow-<colour>` accept any
 * value.
 *
 * That silently breaks things. `text-body` would be classified as a text
 * colour, so a button composing `text-primary-foreground` with a `text-body`
 * size class would have the colour discarded as a duplicate — producing
 * near-black text on a royal blue fill. The failure is invisible in the source
 * and only shows up on screen.
 *
 * These lists must stay in step with `styles/tokens/typography.css` and
 * `styles/tokens/elevation.css`.
 */
const FONT_SIZES = [
  'display',
  'h1',
  'h2',
  'h3',
  'h4',
  'body-lg',
  'body',
  'small',
  'caption',
  'label',
] as const;

const SHADOWS = ['flat', 'low', 'medium', 'high', 'floating'] as const;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: [...FONT_SIZES] }],
      shadow: [{ shadow: [...SHADOWS] }],
    },
  },
});

/**
 * Merges conditional class names and resolves conflicting Tailwind utilities,
 * so the last-specified utility always wins (e.g. `cn('p-2', 'p-4')` -> `p-4`).
 *
 * This is the single source of truth for class composition across the app.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
