'use client';

import { Switch as SwitchPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '@/utils/cn';

function Switch({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: 'sm' | 'default';
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        'peer group/switch relative inline-flex shrink-0 items-center rounded-full',
        'border border-transparent outline-none',
        'transition-[background-color,box-shadow] duration-150',
        // Expanded hit target without growing the visible control.
        'after:absolute after:-inset-x-3 after:-inset-y-2',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'data-[size=default]:h-5 data-[size=default]:w-9',
        'data-[size=sm]:h-4 data-[size=sm]:w-7',
        'data-checked:bg-primary data-unchecked:bg-input',
        'aria-invalid:ring-destructive',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        'dark:data-unchecked:bg-input/80',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none block rounded-full bg-background shadow-low ring-0',
          'transition-transform duration-150',
          'group-data-[size=default]/switch:size-4',
          'group-data-[size=sm]/switch:size-3',
          'group-data-[size=default]/switch:data-checked:translate-x-4',
          'group-data-[size=sm]/switch:data-checked:translate-x-3',
          'group-data-[size=default]/switch:data-unchecked:translate-x-0.5',
          'group-data-[size=sm]/switch:data-unchecked:translate-x-0.5',
          'dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground',
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
