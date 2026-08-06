import type * as React from 'react';

import { cn } from '@/utils/cn';

/**
 * Loading placeholder.
 *
 * A shimmer sweep rather than a pulse. Pulsing opacity reads as "something is
 * broken and blinking"; a sweep travelling in the reading direction reads as
 * "content is arriving", which is the message a loading state should carry.
 *
 * The animation is defined as the `shimmer` utility in `styles/base.css`, and
 * the global `prefers-reduced-motion` rule reduces it to a static block.
 *
 * Give every skeleton the dimensions of the content it stands in for.
 * Placeholders that do not match cause a layout jump on load, which is worse
 * than showing nothing at all.
 */
function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      /* A translucent tint of the foreground rather than `bg-muted`: it stays
         visible on both the page and a raised card, in either theme, where a
         fixed fill would disappear against one of them. */
      className={cn('shimmer rounded-md bg-foreground/10', className)}
      {...props}
    />
  );
}

export { Skeleton };
