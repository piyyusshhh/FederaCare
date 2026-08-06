import type { Transition, Variants } from 'framer-motion';

/**
 * FederaCare — Motion system.
 *
 * Every animation in the product is composed from the values in this file.
 * Motion defined inline drifts: one card eases over 200ms, the next over 300,
 * and the interface stops feeling like one piece of software. Centralising it
 * also means a change to the house easing curve is a single edit.
 *
 * The governing idea is restraint. In an enterprise tool, motion exists to
 * explain what changed — where a panel came from, which element is new — not
 * to entertain. Anything longer than about 400ms starts to feel like waiting.
 *
 * Accessibility is handled globally by `MotionConfig reducedMotion="user"` in
 * `providers/motion-provider.tsx`, so no variant here needs its own guard.
 */

type CubicBezier = [number, number, number, number];

/**
 * Durations in seconds (Framer Motion's unit, unlike CSS).
 *
 * Scaled to distance travelled: a colour change is `fast`, a card sliding in
 * is `normal`, a full-page transition is `slow`. Large elements moving quickly
 * read as jarring, small elements moving slowly read as sluggish.
 */
export const DURATION = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
  slower: 0.6,
} as const;

/**
 * Easing curves.
 *
 * `standard` is the house curve: a fast start that decelerates into place,
 * which is how physical objects behave and why it looks correct for almost
 * everything. Linear motion is the giveaway of an interface that has not been
 * designed.
 *
 * `entrance` and `exit` are asymmetric on purpose — elements should arrive
 * gently and leave quickly, because a user who dismissed something is already
 * done with it.
 */
export const EASE = {
  standard: [0.2, 0, 0, 1],
  entrance: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  /** Overshoots slightly. Reserved for elements that should feel physical. */
  emphasized: [0.34, 1.26, 0.64, 1],
} satisfies Record<string, CubicBezier>;

/** Ready-made transitions. Prefer these over assembling duration and ease. */
export const TRANSITION = {
  fast: { duration: DURATION.fast, ease: EASE.standard },
  normal: { duration: DURATION.normal, ease: EASE.standard },
  slow: { duration: DURATION.slow, ease: EASE.standard },
  entrance: { duration: DURATION.normal, ease: EASE.entrance },
  exit: { duration: DURATION.fast, ease: EASE.exit },
  /**
   * A spring rather than a duration. Springs interrupt gracefully — if the
   * user reverses a gesture mid-flight the motion redirects instead of
   * snapping — which is why they suit anything driven by direct interaction.
   */
  spring: { type: 'spring', stiffness: 400, damping: 30, mass: 0.8 },
} satisfies Record<string, Transition>;

/* --------------------------------------------------------------------------
 * Variants
 *
 * Every set uses the same `hidden` / `visible` / `exit` state names so they
 * can be swapped on a component without touching its markup, and so a parent
 * can drive its children by propagating a single state.
 * ----------------------------------------------------------------------- */

/** Opacity only. The safest entrance — nothing moves, so nothing can jar. */
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITION.normal },
  exit: { opacity: 0, transition: TRANSITION.exit },
};

/**
 * Fade with a short upward travel. The default for content appearing in place.
 * The distance is deliberately small: 8px suggests arrival, 40px is a slide.
 */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: TRANSITION.entrance },
  exit: { opacity: 0, y: 8, transition: TRANSITION.exit },
};

/** Fade with downward travel. For elements anchored above their trigger. */
export const fadeDownVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: TRANSITION.entrance },
  exit: { opacity: 0, y: -8, transition: TRANSITION.exit },
};

/**
 * Builds a slide from any edge, for drawers and side panels.
 *
 * A factory rather than four near-identical exports: the distance and easing
 * stay defined once, so a change applies to every direction.
 */
export function slideVariants(
  from: 'left' | 'right' | 'top' | 'bottom',
  distance = 24,
): Variants {
  const isHorizontal = from === 'left' || from === 'right';
  const sign = from === 'left' || from === 'top' ? -1 : 1;
  const offset = distance * sign;

  const displaced = isHorizontal ? { x: offset } : { y: offset };
  const settled = isHorizontal ? { x: 0 } : { y: 0 };

  return {
    hidden: { opacity: 0, ...displaced },
    visible: { opacity: 1, ...settled, transition: TRANSITION.entrance },
    exit: { opacity: 0, ...displaced, transition: TRANSITION.exit },
  };
}

/**
 * Scale from slightly small. Used where an element should feel like it grew
 * out of its trigger — menus, popovers, tooltips.
 *
 * Starting at 0.96 rather than 0 matters: scaling from zero draws the eye to
 * the animation itself, while a near-miss reads as the element settling.
 */
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: TRANSITION.entrance },
  exit: { opacity: 0, scale: 0.96, transition: TRANSITION.exit },
};

/**
 * Draws an SVG stroke on, from nothing to its full length.
 *
 * Framer Motion normalises `pathLength` to 0–1 on any stroked SVG element, so
 * this works on a `path`, `line`, `circle` or `ellipse` without measuring
 * anything. Slower than the other entrances because a line being drawn is read
 * along its length rather than taken in at once.
 */
export const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: DURATION.slower, ease: EASE.entrance },
  },
  exit: { opacity: 0, transition: TRANSITION.exit },
};

/** Route-level transition. Subtle by necessity — it runs on every navigation. */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: TRANSITION.normal },
  exit: { opacity: 0, transition: TRANSITION.exit },
};

/**
 * Dialogs animate in two parts. The scrim only fades, so it never draws
 * attention away from the panel; the panel scales up from the centre.
 */
export const dialogOverlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITION.fast },
  exit: { opacity: 0, transition: TRANSITION.exit },
};

export const dialogContentVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0, transition: TRANSITION.entrance },
  exit: { opacity: 0, scale: 0.97, y: 8, transition: TRANSITION.exit },
};

/**
 * Dropdowns, menus and popovers — scale from the trigger with a short fade.
 * Slightly faster than a dialog because the travel distance is smaller.
 */
export const dropdownVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: -4 },
  visible: { opacity: 1, scale: 1, y: 0, transition: TRANSITION.fast },
  exit: { opacity: 0, scale: 0.96, y: -4, transition: TRANSITION.exit },
};

/** Toast entrance: slides up from the notification edge. */
export const toastVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: TRANSITION.entrance },
  exit: { opacity: 0, y: 8, scale: 0.98, transition: TRANSITION.exit },
};

/** Drawer / sheet from the right edge. */
export const drawerVariants = slideVariants('right', 32);

/* --------------------------------------------------------------------------
 * Stagger
 * ----------------------------------------------------------------------- */

/**
 * Parent variant that releases its children in sequence.
 *
 * Stagger turns a list appearing all at once into something the eye can
 * follow. Keep the interval short — beyond roughly 60ms per item a long list
 * feels like it is loading slowly rather than animating.
 */
export function staggerContainerVariants(stagger = 0.04, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
    exit: {},
  };
}

/** Child of a stagger container. Inherits its timing from the parent. */
export const staggerItemVariants: Variants = fadeUpVariants;

/* --------------------------------------------------------------------------
 * Interaction presets
 *
 * Spread onto a motion component rather than used as variants, because they
 * describe gesture responses rather than mount states.
 * ----------------------------------------------------------------------- */

/**
 * Card hover: a small lift plus a shadow change handled in CSS.
 *
 * `y` rather than `scale`, because scaling a card resamples its text and any
 * chart inside it, which looks soft. Translation stays crisp.
 *
 * The timing lives inside each gesture rather than as a sibling `transition`
 * key. A top-level `transition` would also govern any variant-driven entrance
 * on the same element, so a card that both staggers in and lifts on hover
 * would inherit the spring for its entrance too. Scoping it here lets the two
 * compose without interfering.
 */
export const hoverLift = {
  whileHover: { y: -3, transition: TRANSITION.spring },
  whileTap: { y: -1, transition: TRANSITION.fast },
} as const;

/** Press feedback for buttons and other small controls. */
export const pressScale = {
  whileTap: { scale: 0.98, transition: TRANSITION.fast },
} as const;

/**
 * Shared `whileInView` configuration for scroll-triggered entrances.
 *
 * `once` is essential: re-animating on every scroll past is distracting and
 * makes long pages feel unstable. The negative margin fires the animation
 * slightly before the element reaches the viewport edge, so it is already
 * settled by the time it is fully visible.
 */
export const inViewOptions = {
  once: true,
  margin: '0px 0px -10% 0px',
} as const;
