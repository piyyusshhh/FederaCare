'use client';

import { m } from 'framer-motion';

import { Logo } from '@/components/common/logo';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { fadeVariants } from '@/lib/motion';

/**
 * Landing page navigation.
 *
 * Logo, a one-line product descriptor, and the theme toggle. Nothing else.
 * There is no product to navigate to yet, and a bar padded out with
 * placeholder links is the fastest way to make a page look unfinished.
 *
 * The descriptor does the work a nav bar full of links would otherwise be
 * pretending to do: it tells a first-time visitor what category the product is
 * in before they read a word of the hero. Set at caption size in muted
 * foreground and separated by a hairline, it reads as a subtitle to the name
 * rather than as a second piece of navigation. It drops below `sm`, where the
 * line would either wrap or crowd the toggle.
 *
 * The bar is transparent rather than filled. A solid header would cut a hard
 * line across the backdrop's glow immediately below it; letting the treatment
 * run underneath keeps the top of the page as one surface. The blur only
 * matters once content scrolls beneath it.
 */
export function LandingNav() {
  return (
    <m.header
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-40 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-header max-w-content items-center justify-between px-page-sm md:px-page-md lg:px-page-lg">
        <div className="flex items-center gap-3.5">
          <Logo size="sm" />

          <span aria-hidden="true" className="hidden h-3 w-px bg-border/80 sm:block" />

          {/*
            A touch of positive tracking. The wordmark beside it is set tight,
            and small text inherits that reading — opening this up slightly is
            what keeps it from looking like part of the name.
          */}
          <span className="hidden text-caption font-medium tracking-[0.02em] text-muted-foreground sm:block">
            AI Healthcare OS
          </span>
        </div>

        <ThemeToggle />
      </div>
    </m.header>
  );
}
