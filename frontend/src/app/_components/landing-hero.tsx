'use client';

import { m } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import {
  fadeUpVariants,
  fadeVariants,
  hoverLift,
  staggerContainerVariants,
} from '@/lib/motion';

import { FederationVisual } from './federation-visual';

/**
 * Hero section.
 *
 * Centred, single column, no product screenshot. With nothing to place beside
 * it, a split layout would leave one half doing nothing, and the asymmetry
 * would read as a missing asset rather than a choice. A centred column with
 * real vertical space around it is the honest composition for this content.
 *
 * The whole section is one stagger container: badge, headline, subtitle,
 * buttons and finally the diagram arrive in reading order. The sequence is
 * what makes the page feel composed rather than merely animated — it walks the
 * eye down the hierarchy once, then gets out of the way. Nothing loops, and
 * the last element settles inside a second.
 *
 * The bottom padding is smaller than the top even though the section is
 * symmetrical in structure. The diagram carries its own generous margin and
 * ends in empty space, so matching the top padding would leave an obvious hole
 * above the feature grid. Optical balance, not measured balance.
 */
export function LandingHero() {
  return (
    <m.section
      variants={staggerContainerVariants(0.07, 0.05)}
      initial="hidden"
      animate="visible"
      className="mx-auto flex max-w-5xl flex-col items-center px-page-sm pt-14 pb-14 text-center sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      <m.p
        variants={fadeVariants}
        className="inline-flex items-center gap-2.5 rounded-full bg-card/80 py-1.5 pr-4 pl-3 text-caption font-medium tracking-[0.01em] text-muted-foreground shadow-low ring-1 ring-border backdrop-blur-sm"
      >
        <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
        AI-Powered Federated Healthcare
      </m.p>

      <m.h1
        variants={fadeUpVariants}
        className="mt-8 max-w-[18ch] text-display tracking-[-0.038em] text-balance sm:mt-9 sm:max-w-none"
      >
        Healthcare Intelligence
        {/*
          The two clauses are forced apart only from `lg`, where the column is
          wide enough for the longer one to fit on a single line. Below that
          the break is left off and `text-balance` distributes the words
          evenly — a hard break at a width that cannot hold it produces a
          ragged third line, which looks worse than no break at all.
        */}
        <br className="hidden lg:block" />{' '}
        <span className="text-muted-foreground">Without Compromising Privacy</span>
      </m.h1>

      <m.p
        variants={fadeVariants}
        className="mt-5 max-w-xl text-body-lg leading-relaxed text-pretty text-muted-foreground sm:mt-6"
      >
        Build secure, privacy-preserving healthcare intelligence using federated learning,
        AI-driven analytics, and real-time clinical insights.
      </m.p>

      <m.div
        variants={staggerContainerVariants(0.06)}
        className="mt-9 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center"
      >
        <m.div variants={fadeUpVariants} {...hoverLift}>
          <Button size="lg" className="w-full rounded-full px-7 shadow-medium sm:w-auto">
            Explore Platform
            <ArrowRightIcon
              size={ICON_SIZE.md}
              strokeWidth={ICON_STROKE.default}
              aria-hidden="true"
            />
          </Button>
        </m.div>

        <m.div variants={fadeUpVariants} {...hoverLift}>
          <Button
            variant="outline"
            size="lg"
            className="w-full rounded-full bg-card/60 px-7 sm:w-auto"
          >
            View Architecture
          </Button>
        </m.div>
      </m.div>

      <FederationVisual />
    </m.section>
  );
}
