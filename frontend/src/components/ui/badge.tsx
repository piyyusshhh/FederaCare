import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type * as React from 'react';

import { cn } from '@/utils/cn';

/**
 * Badge.
 *
 * Adapted from shadcn/ui for the FederaCare design system.
 *
 * Status variants use the *subtle* colour roles rather than solid fills. A
 * dashboard row can carry several badges at once, and solid saturated pills
 * turn a data table into a set of traffic lights — the tinted treatment keeps
 * the text as the thing being read.
 *
 * For domain state (`Active`, `Training`, `Failed`) prefer `StatusBadge`,
 * which adds a leading indicator dot and maps state names to these tones in
 * one place.
 */
const badgeVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap',
    'h-6 rounded-full border border-transparent px-2.5',
    'text-caption font-medium',
    'transition-colors duration-150',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    "[&>svg]:pointer-events-none [&>svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border-border text-foreground',
        success: 'bg-success-subtle text-success-subtle-foreground',
        warning: 'bg-warning-subtle text-warning-subtle-foreground',
        info: 'bg-info-subtle text-info-subtle-foreground',
        destructive: 'bg-destructive-subtle text-destructive-subtle-foreground',
        accent: 'bg-brand-accent-subtle text-brand-accent-subtle-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({
  className,
  variant = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span';

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
