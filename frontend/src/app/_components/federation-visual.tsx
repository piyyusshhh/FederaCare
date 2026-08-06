'use client';

import { m } from 'framer-motion';

import { drawVariants, scaleInVariants, staggerContainerVariants } from '@/lib/motion';

/**
 * The hero's one visual: a federated training round, drawn as a diagram.
 *
 * Five institutions on a shared orbit, each contributing to a single aggregated
 * model at the centre. That is the entire product in one figure — and the one
 * thing the headline cannot show. "Privacy-preserving federated learning" is
 * an abstraction until you see that the participants are separate and the
 * model is not.
 *
 * Drawn rather than illustrated. A stock illustration of doctors and clouds
 * would say "we bought a subscription"; a precise geometric figure says the
 * people who built the product designed the page. It is also ~2KB of markup
 * that re-themes for free, stays sharp at any resolution, and needs no
 * network request.
 *
 * ## Why an ellipse
 *
 * A perfect circle reads as a flat diagram in a slide deck. Foreshortening it
 * reads as an orbital plane seen at an angle, which gives the composition
 * depth without any gradient, blur or fake perspective — and it fits the wide,
 * short space between the buttons and the feature grid, where a circle would
 * force the whole section taller.
 *
 * ## Why it echoes the logo
 *
 * Hollow rings arranged around one solid core is the same sentence the brand
 * mark makes. Repeating a form at two scales is what separates a brand from a
 * collection of assets.
 */

const CENTRE = { x: 280, y: 108 } as const;
const ORBIT = { rx: 252, ry: 80 } as const;

/**
 * Five participants at even 72° intervals, the first at twelve o'clock.
 *
 * Five, not six: an even count puts every node opposite another, so each pair
 * of links merges into a straight line through the middle. Six nodes drew
 * three of those, and the horizontal one crossing an ellipse with a bright
 * centre made the whole thing read as an eye. An odd count has no opposites,
 * so every link terminates at the core — which is also the truthful picture.
 */
const NODES = [-90, -18, 54, 126, 198].map((degrees) => {
  const radians = (degrees * Math.PI) / 180;

  return {
    id: degrees,
    x: CENTRE.x + ORBIT.rx * Math.cos(radians),
    y: CENTRE.y + ORBIT.ry * Math.sin(radians),
  };
});

export function FederationVisual() {
  return (
    <m.svg
      variants={staggerContainerVariants(0.055, 0.04)}
      viewBox="0 0 560 216"
      fill="none"
      /*
       * Decorative. The adjacent copy already states that institutions train
       * locally and contribute to one global model, so describing the shape to
       * a screen reader would announce the same idea twice in less useful
       * words.
       */
      aria-hidden="true"
      focusable="false"
      className="mt-16 w-full max-w-2xl sm:mt-20"
    >
      {/*
        Strokes are pinned to CSS pixels rather than scaled with the viewBox.
        Without this the hairlines thin out on a phone and thicken into a
        heavy diagram on a wide monitor. Weight should be a constant.
      */}
      <g vectorEffect="non-scaling-stroke">
        {/* The shared orbit. Barely there — it is the stage, not the subject. */}
        <m.ellipse
          variants={drawVariants}
          cx={CENTRE.x}
          cy={CENTRE.y}
          rx={ORBIT.rx}
          ry={ORBIT.ry}
          strokeWidth={1.15}
          vectorEffect="non-scaling-stroke"
          className="stroke-border"
        />

        {/*
          Contributions, drawn from each node inward. Direction matters: the
          lines grow towards the centre, so the animation performs the
          aggregation rather than just decorating it.
        */}
        {NODES.map((node) => (
          <m.line
            key={node.id}
            variants={drawVariants}
            x1={node.x}
            y1={node.y}
            x2={CENTRE.x}
            y2={CENTRE.y}
            strokeWidth={1.15}
            vectorEffect="non-scaling-stroke"
            className="stroke-primary/35"
          />
        ))}

        {/*
          The participants. Filled with the page background so each one masks
          the link terminating beneath it — lines stop at the institution
          instead of running through it.
        */}
        {NODES.map((node) => (
          <m.circle
            key={node.id}
            variants={scaleInVariants}
            cx={node.x}
            cy={node.y}
            r={5.5}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            className="fill-background stroke-primary/60"
          />
        ))}

        {/* The aggregated model. Last to arrive, and the only accent on the page. */}
        <m.g variants={scaleInVariants}>
          <circle cx={CENTRE.x} cy={CENTRE.y} r={36} className="fill-brand-accent/7" />
          <circle
            cx={CENTRE.x}
            cy={CENTRE.y}
            r={18}
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            className="fill-background stroke-brand-accent/45"
          />
          <circle cx={CENTRE.x} cy={CENTRE.y} r={7.5} className="fill-brand-accent" />
        </m.g>
      </g>
    </m.svg>
  );
}
