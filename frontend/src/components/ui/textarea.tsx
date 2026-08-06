import type * as React from 'react';

import { cn } from '@/utils/cn';

/**
 * Multi-line text input.
 *
 * Shares the Input surface treatment so a form with both never looks like two
 * different design systems. Font size stays 16px on small screens so iOS Safari
 * does not zoom the viewport on focus.
 */
function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex field-sizing-content min-h-16 w-full min-w-0 rounded-md border border-input bg-card px-3 py-2',
        'text-body md:text-small',
        'shadow-low transition-[color,box-shadow,border-color] duration-150 outline-none',
        'placeholder:text-muted-foreground',
        'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60',
        'aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive',
        'dark:bg-input/30 dark:disabled:bg-input/50',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
