import type { LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import { cn } from '@/utils/cn';

interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  icon?: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
  /** Primary and secondary actions. Give the user a way out of the emptiness. */
  action?: ReactNode;
  /** `inline` fits inside a card or panel; `page` fills a route. */
  variant?: 'inline' | 'page';
}

/**
 * Empty state.
 *
 * An empty screen is a design problem, not an absence of one — it is often a
 * user's first impression of a feature. Three things make the difference
 * between a blank panel and a useful one: say what would normally be here, say
 * why it is not, and offer the action that fills it.
 *
 * The copy carries that: `title` names the thing that is missing,
 * `description` explains the state in one sentence, `action` resolves it.
 *
 * The icon is decorative and marked `aria-hidden`, so a screen reader reads
 * the title and description without an "image" announcement in between.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  variant = 'inline',
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        variant === 'inline' ? 'gap-4 px-6 py-12' : 'gap-5 px-6 py-24',
        className,
      )}
      {...props}
    >
      {Icon ? (
        <div
          className={cn(
            'flex items-center justify-center rounded-xl bg-muted text-muted-foreground ring-1 ring-border',
            variant === 'inline' ? 'size-11' : 'size-14',
          )}
        >
          <Icon
            size={variant === 'inline' ? ICON_SIZE.lg : ICON_SIZE['2xl']}
            strokeWidth={ICON_STROKE.light}
            aria-hidden="true"
          />
        </div>
      ) : null}

      <div className="flex max-w-prose flex-col gap-1.5">
        <p className={variant === 'inline' ? 'text-h4' : 'text-h3'}>{title}</p>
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

      {action ? (
        <div className="flex flex-wrap items-center justify-center gap-component">
          {action}
        </div>
      ) : null}
    </div>
  );
}
