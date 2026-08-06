import { Loader2Icon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import { cn } from '@/utils/cn';

interface LoadingStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  /** `inline` fits inside a card or panel; `page` fills a route. */
  variant?: 'inline' | 'page';
}

/**
 * Loading state.
 *
 * A centred spinner with optional copy. Pair with skeletons when the layout
 * shape is known; use this when the whole region is waiting on a single gate.
 */
export function LoadingState({
  title,
  description,
  variant = 'inline',
  className,
  ...props
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        'flex flex-col items-center justify-center text-center',
        variant === 'inline' ? 'gap-4 px-6 py-12' : 'gap-5 px-6 py-24',
        className,
      )}
      {...props}
    >
      <Loader2Icon
        size={variant === 'inline' ? ICON_SIZE.lg : ICON_SIZE.xl}
        strokeWidth={ICON_STROKE.default}
        className="animate-spin text-muted-foreground"
        aria-hidden="true"
      />

      {title || description ? (
        <div className="flex max-w-prose flex-col gap-1.5">
          {title ? (
            <p className={variant === 'inline' ? 'text-h4' : 'text-h3'}>{title}</p>
          ) : null}
          {description ? (
            <p
              className={cn(
                'text-muted-foreground',
                variant === 'inline' ? 'text-small' : 'text-body',
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );
}
