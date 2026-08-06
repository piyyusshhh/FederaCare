'use client';

import { m } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ShieldCheckIcon, SparklesIcon, WaypointsIcon } from 'lucide-react';

import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import {
  hoverLift,
  inViewOptions,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/motion';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

/*
 * Three, not four or six. Three fits one row on a laptop and two on a tablet
 * without a stranded item, and it is about as many claims as a visitor will
 * actually read before scrolling.
 *
 * Icons are chosen to avoid the medical shorthand the brand rejects: a shield
 * for privacy, a node graph for federation, and the standard spark for model
 * output.
 */
const FEATURES: readonly Feature[] = [
  {
    icon: ShieldCheckIcon,
    title: 'Privacy First',
    description:
      'Patient records never leave the hospital that holds them. Only model parameters are exchanged, and nothing in that exchange can be traced back to an individual.',
  },
  {
    icon: SparklesIcon,
    title: 'AI Intelligence',
    description:
      'Clinical analytics and decision support that improve as the network grows, surfaced where care actually happens rather than in a quarterly report.',
  },
  {
    icon: WaypointsIcon,
    title: 'Federated Learning',
    description:
      'Every participating institution trains locally and contributes to one global model, so a small clinic benefits from the scale of the entire network.',
  },
];

/**
 * Feature grid beneath the hero.
 *
 * Animated with `whileInView` rather than on mount. These sit below the fold,
 * and running their entrance immediately means it is over before anyone
 * scrolls to them — the animation would exist only in the code. `once` is set
 * in `inViewOptions`, so nothing re-animates on the way back up.
 *
 * Hover is a lift plus one step of elevation, from `hoverLift`. The lift is a
 * transform and the shadow is a CSS transition, so neither triggers layout and
 * the pair stays on the compositor.
 */
export function FeatureGrid() {
  return (
    <m.section
      aria-label="Platform capabilities"
      variants={staggerContainerVariants(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOptions}
      className="mx-auto grid max-w-6xl grid-cols-1 gap-grid px-page-sm pb-24 sm:px-page-md md:grid-cols-3 lg:gap-6 lg:px-page-lg lg:pb-32"
    >
      {FEATURES.map(({ icon: Icon, title, description }) => (
        <m.article
          key={title}
          variants={staggerItemVariants}
          {...hoverLift}
          className="group flex flex-col rounded-xl bg-card p-6 shadow-low ring-1 ring-border transition-shadow duration-200 hover:shadow-high lg:p-7"
        >
          <span className="flex size-10 items-center justify-center rounded-lg bg-brand-accent-subtle text-brand-accent-subtle-foreground ring-1 ring-border">
            <Icon
              size={ICON_SIZE.lg}
              strokeWidth={ICON_STROKE.default}
              aria-hidden="true"
            />
          </span>

          <h2 className="mt-5 text-h4">{title}</h2>

          <p className="mt-2 text-small text-pretty text-muted-foreground">
            {description}
          </p>
        </m.article>
      ))}
    </m.section>
  );
}
