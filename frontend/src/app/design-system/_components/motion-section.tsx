'use client';

import { AnimatePresence, m } from 'framer-motion';
import { RotateCcwIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  dialogContentVariants,
  dialogOverlayVariants,
  DURATION,
  fadeUpVariants,
  fadeVariants,
  hoverLift,
  scaleInVariants,
  slideVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/motion';

import { ShowcaseSection, Specimen, SpecimenSurface, TokenLabel } from './showcase';

/**
 * Note the `m` import rather than `motion`.
 *
 * `MotionProvider` wraps the app in `LazyMotion … strict`, which loads the DOM
 * animation features on demand and throws if the full `motion` component is
 * used. That constraint is the point: it keeps the heavyweight layout and drag
 * engines out of the bundle unless something genuinely needs them.
 */

const DEMOS = [
  [
    'fade',
    fadeVariants,
    'Opacity only. The safest entrance — nothing moves, so nothing jars.',
  ],
  [
    'fadeUp',
    fadeUpVariants,
    'The default for content appearing in place. 8px suggests arrival; 40px would be a slide.',
  ],
  [
    'scaleIn',
    scaleInVariants,
    'Menus and popovers. Starts at 0.96 — scaling from zero draws the eye to the animation itself.',
  ],
  [
    'slide',
    slideVariants('right'),
    'Drawers and side panels, built by a factory so every direction shares one definition.',
  ],
] as const;

const STAGGER_ITEMS = ['St. Mary’s Regional', 'Northfield General', 'Lakeside Institute'];

export function MotionSection() {
  // Changing the key remounts the demos, which replays their entrance.
  const [replayKey, setReplayKey] = useState(0);
  const [isDialogOpen, setDialogOpen] = useState(false);

  return (
    <ShowcaseSection
      id="motion"
      title="Motion"
      description="Every animation is composed from one file. Motion written inline drifts — one card eases over 200ms, the next over 300 — and the interface stops feeling like a single piece of software. The governing idea is restraint: in an enterprise tool, motion explains what changed, it does not entertain."
    >
      <Specimen
        title="Timing"
        note="Duration scales with distance travelled. Large elements moving quickly read as jarring; small elements moving slowly read as sluggish."
        className="block"
      >
        <SpecimenSurface className="flex flex-wrap gap-8">
          {Object.entries(DURATION).map(([name, seconds]) => (
            <div key={name} className="flex flex-col gap-1">
              <code className="font-mono text-caption">{name}</code>
              <span className="text-caption text-muted-foreground tabular-nums">
                {seconds * 1000}ms
              </span>
            </div>
          ))}
          <div className="flex flex-col gap-1">
            <code className="font-mono text-caption">standard ease</code>
            <span className="text-caption text-muted-foreground">
              cubic-bezier(0.2, 0, 0, 1)
            </span>
          </div>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Entrance variants"
        note="Every set uses the same hidden / visible / exit state names, so a variant can be swapped on a component without touching its markup."
        className="block"
      >
        <div className="flex w-full flex-col gap-4">
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => setReplayKey((key) => key + 1)}
          >
            <RotateCcwIcon aria-hidden="true" />
            Replay
          </Button>

          <div className="grid w-full gap-grid sm:grid-cols-2 xl:grid-cols-4">
            {DEMOS.map(([name, variants, note]) => (
              <m.div
                key={`${name}-${replayKey}`}
                variants={variants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-2 rounded-lg bg-card p-5 ring-1 ring-border"
              >
                <code className="font-mono text-caption text-foreground">{name}</code>
                <p className="text-caption text-muted-foreground">{note}</p>
              </m.div>
            ))}
          </div>
        </div>
      </Specimen>

      <Specimen
        title="Stagger"
        note="Turns a list appearing at once into something the eye can follow. Keep the interval short — beyond about 60ms per item a long list feels like it is loading slowly rather than animating."
        className="block"
      >
        <SpecimenSurface>
          <m.ul
            key={replayKey}
            variants={staggerContainerVariants()}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-2"
          >
            {STAGGER_ITEMS.map((item) => (
              <m.li
                key={item}
                variants={staggerItemVariants}
                className="rounded-md bg-muted px-4 py-3 text-small"
              >
                {item}
              </m.li>
            ))}
          </m.ul>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Card hover"
        note="Translation rather than scale: scaling a card resamples its text and any chart inside it, which looks soft. A spring is used so a reversed pointer redirects the motion instead of snapping."
        className="block"
      >
        <div className="grid w-full gap-grid sm:grid-cols-3">
          {['Round 24', 'Round 25', 'Round 26'].map((label) => (
            <m.div
              key={label}
              {...hoverLift}
              className="cursor-default rounded-lg bg-card p-5 shadow-low ring-1 ring-border transition-shadow hover:shadow-medium"
            >
              <p className="text-h4">{label}</p>
              <p className="mt-1 text-caption text-muted-foreground">
                12 participants · 94.2% accuracy
              </p>
            </m.div>
          ))}
          <TokenLabel>hoverLift</TokenLabel>
        </div>
      </Specimen>

      <Specimen
        title="Dialog"
        note="Two parts: the scrim only fades so it never competes with the panel, and the panel scales up from the centre. Escape closes it and focus returns to the trigger."
        className="block"
      >
        <SpecimenSurface>
          <Button variant="outline" onClick={() => setDialogOpen(true)}>
            Open dialog
          </Button>

          <AnimatePresence>
            {isDialogOpen ? (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-page-sm">
                <m.div
                  variants={dialogOverlayVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute inset-0 bg-foreground/40"
                  onClick={() => setDialogOpen(false)}
                  aria-hidden="true"
                />

                <m.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="ds-dialog-title"
                  variants={dialogContentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setDialogOpen(false);
                  }}
                  tabIndex={-1}
                  autoFocus
                  className="relative w-full max-w-md rounded-lg bg-popover p-card text-popover-foreground shadow-floating ring-1 ring-border"
                >
                  <h3 id="ds-dialog-title" className="text-h4">
                    Motion demonstration
                  </h3>
                  <p className="mt-2 text-small text-muted-foreground">
                    A minimal illustration of the dialog variants. Production dialogs use
                    the Radix primitive, which adds a focus trap, scroll locking and the
                    full accessibility contract.
                  </p>
                  <div className="mt-6 flex justify-end">
                    <Button size="sm" onClick={() => setDialogOpen(false)}>
                      Close
                    </Button>
                  </div>
                </m.div>
              </div>
            ) : null}
          </AnimatePresence>
        </SpecimenSurface>
      </Specimen>

      <Specimen title="Reduced motion" className="block">
        <SpecimenSurface>
          <p className="max-w-prose text-small text-muted-foreground">
            Every animation on this page respects the operating system&apos;s
            reduce-motion setting. It is handled in two places, so no individual component
            has to remember: Framer Motion is configured with{' '}
            <code className="font-mono text-caption">reducedMotion=&quot;user&quot;</code>{' '}
            in the provider, and a CSS rule in{' '}
            <code className="font-mono text-caption">styles/base.css</code> collapses
            transitions and keyframes. Enable the setting and reload — the content still
            arrives, it simply stops moving.
          </p>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
