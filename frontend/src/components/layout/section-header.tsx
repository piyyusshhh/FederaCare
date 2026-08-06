import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface SectionHeaderProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Small uppercase line above the title. Use sparingly — it is emphasis. */
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned controls: filters, primary action, overflow menu. */
  actions?: ReactNode;
  /** Renders the heading at the given level. Defaults to `h2`. */
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Section header — title, supporting copy and section-level actions.
 *
 * Exists so the relationship between a title, its description and its actions
 * is decided once. Rebuilt per screen, these drift by a few pixels each time
 * and the product slowly stops feeling like one thing.
 *
 * The heading level is a prop rather than fixed, because heading order is
 * structure, not styling. A screen reader user navigates by that outline, so
 * an `h3` nested under an `h2` must actually be an `h3` — while still looking
 * however the design calls for.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  as: Heading = 'h2',
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        {eyebrow ? (
          <span className="text-label text-muted-foreground uppercase">{eyebrow}</span>
        ) : null}

        <Heading className="text-h3 text-balance">{title}</Heading>

        {description ? (
          <p className="max-w-prose text-small text-muted-foreground">{description}</p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 items-center gap-component">{actions}</div>
      ) : null}
    </div>
  );
}
