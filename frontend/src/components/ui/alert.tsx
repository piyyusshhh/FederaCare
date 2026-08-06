import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import { cn } from '@/utils/cn';

/**
 * Inline status banner.
 *
 * Status variants use the subtle colour roles — the same treatment as Badge —
 * so a page can host several alerts without becoming a wall of saturated fills.
 */
const alertVariants = cva(
  [
    'group/alert relative grid w-full gap-0.5 rounded-md border px-3 py-2.5 text-left text-small',
    'has-data-[slot=alert-action]:pr-18',
    'has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2',
    "*:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: 'border-border bg-card text-card-foreground',
        info: 'border-info-subtle bg-info-subtle text-info-subtle-foreground',
        success: 'border-success-subtle bg-success-subtle text-success-subtle-foreground',
        warning: 'border-warning-subtle bg-warning-subtle text-warning-subtle-foreground',
        destructive:
          'border-destructive-subtle bg-destructive-subtle text-destructive-subtle-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'font-medium group-has-[>svg]/alert:col-start-2',
        '[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-small text-balance opacity-90 md:text-pretty',
        '[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
        '[&_p:not(:last-child)]:mb-4',
        className,
      )}
      {...props}
    />
  );
}

function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-action"
      className={cn('absolute top-2 right-2', className)}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
