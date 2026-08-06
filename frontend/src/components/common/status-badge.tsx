import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

/**
 * Status badge — a labelled state indicator.
 *
 * Colour alone must never be the only carrier of meaning (WCAG 1.4.1): around
 * one in twelve men cannot reliably separate the success and error tones. Every
 * badge therefore pairs its tone with a written label, and the dot gives a
 * second, position-independent cue while scanning a column of rows.
 *
 * `live` adds a slow pulse for states that are genuinely in progress — a
 * training round mid-flight, a client currently syncing. It is deliberately
 * restricted to that meaning: a dashboard where several things pulse at once
 * stops communicating urgency and starts communicating noise.
 */
const statusDotVariants = cva('size-1.5 shrink-0 rounded-full', {
  variants: {
    tone: {
      neutral: 'bg-muted-foreground',
      info: 'bg-info',
      success: 'bg-success',
      warning: 'bg-warning',
      critical: 'bg-destructive',
      active: 'bg-brand-accent',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** Maps a semantic tone onto the badge treatment that carries it. */
const TONE_TO_BADGE_VARIANT = {
  neutral: 'secondary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  critical: 'destructive',
  active: 'accent',
} as const satisfies Record<StatusTone, ComponentProps<typeof Badge>['variant']>;

export type StatusTone =
  'neutral' | 'info' | 'success' | 'warning' | 'critical' | 'active';

interface StatusBadgeProps
  extends
    Omit<ComponentProps<typeof Badge>, 'variant' | 'children'>,
    VariantProps<typeof statusDotVariants> {
  /** The visible state name. Required — the dot is a supplement, not a label. */
  children: React.ReactNode;
  /** Animates the dot. Use only while something is actually in progress. */
  live?: boolean;
}

export function StatusBadge({
  tone = 'neutral',
  live = false,
  className,
  children,
  ...props
}: StatusBadgeProps) {
  const resolvedTone = tone ?? 'neutral';

  return (
    <Badge
      variant={TONE_TO_BADGE_VARIANT[resolvedTone]}
      className={cn('pl-2', className)}
      {...props}
    >
      <span className="relative flex items-center">
        {live ? (
          <span
            className={cn(
              statusDotVariants({ tone: resolvedTone }),
              'absolute animate-ping opacity-75',
            )}
          />
        ) : null}
        <span className={statusDotVariants({ tone: resolvedTone })} />
      </span>
      {children}
    </Badge>
  );
}
