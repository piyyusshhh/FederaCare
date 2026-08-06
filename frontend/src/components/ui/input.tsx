import type * as React from 'react';

import { cn } from '@/utils/cn';

/**
 * Text input.
 *
 * Adapted from shadcn/ui for the FederaCare design system.
 *
 * Two details worth keeping:
 *
 *   The font size is 16px on small screens and 14px from `md` up. Any input
 *   below 16px causes iOS Safari to zoom the viewport on focus, which is
 *   disorienting and does not zoom back out.
 *
 *   Invalid state is driven by `aria-invalid` rather than a prop. That way the
 *   visual treatment and the accessibility annotation can never disagree — a
 *   field that looks wrong is always announced as wrong.
 */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-9 w-full min-w-0 rounded-md border border-input bg-card px-3 py-1',
        'text-body md:text-small',
        'shadow-low transition-[color,box-shadow,border-color] duration-150 outline-none',
        'placeholder:text-muted-foreground',
        'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60',
        'aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive',
        'file:mr-3 file:inline-flex file:h-7 file:cursor-pointer file:rounded-sm file:border-0 file:bg-secondary file:px-3 file:text-caption file:font-medium file:text-secondary-foreground',
        'dark:bg-input/30 dark:disabled:bg-input/50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
