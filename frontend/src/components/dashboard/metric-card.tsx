import type { LucideIcon } from 'lucide-react';
import { MinusIcon, TrendingDownIcon, TrendingUpIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import { cn } from '@/utils/cn';

export type MetricTrend = 'up' | 'down' | 'flat';

/**
 * Whether a rising number is good news depends entirely on what is being
 * measured: model accuracy up is positive, dropout rate up is not. The caller
 * declares the intent and the component colours accordingly, so no screen has
 * to hand-pick a class.
 */
export type MetricSentiment = 'positive' | 'negative' | 'neutral';

const TREND_ICON: Record<MetricTrend, LucideIcon> = {
  up: TrendingUpIcon,
  down: TrendingDownIcon,
  flat: MinusIcon,
};

const SENTIMENT_CLASS: Record<MetricSentiment, string> = {
  positive: 'text-success',
  negative: 'text-destructive',
  neutral: 'text-muted-foreground',
};

interface MetricCardProps extends Omit<ComponentProps<typeof Card>, 'children'> {
  label: string;
  /** Pre-formatted for display. Formatting is the caller's decision. */
  value: ReactNode;
  /** Optional unit rendered next to the value at reduced emphasis. */
  unit?: string;
  icon?: LucideIcon;
  /** Change against the comparison period, e.g. `+12.4%`. */
  delta?: string;
  trend?: MetricTrend;
  sentiment?: MetricSentiment;
  /** What the delta is measured against, e.g. `vs. last round`. */
  comparisonLabel?: string;
  /** Slot for a sparkline or other inline visual. */
  chart?: ReactNode;
  loading?: boolean;
}

/**
 * Metric card — a single number with its context.
 *
 * The visual hierarchy is the whole point. The number is the largest thing on
 * the card and set in tabular figures so digits stay column-aligned and a row
 * of cards does not shimmer as values update. The label sits above it, small
 * and quiet; the change sits below, coloured by meaning rather than direction.
 *
 * A bare number is not information. `delta` and `comparisonLabel` are what
 * turn "94.2%" into something a user can act on.
 */
export function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  delta,
  trend = 'flat',
  sentiment = 'neutral',
  comparisonLabel,
  chart,
  loading = false,
  className,
  ...props
}: MetricCardProps) {
  const TrendIcon = TREND_ICON[trend];

  return (
    <Card className={cn('gap-3', className)} {...props}>
      <CardHeader className="grid-cols-[1fr_auto] items-center gap-3">
        <span className="truncate text-label text-muted-foreground uppercase">
          {label}
        </span>

        {Icon ? (
          <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Icon
              size={ICON_SIZE.md}
              strokeWidth={ICON_STROKE.default}
              aria-hidden="true"
            />
          </span>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-col gap-2">
        {loading ? (
          <>
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-4 w-36" />
          </>
        ) : (
          <>
            <p className="flex items-baseline gap-1.5">
              {/* Tabular figures keep digits the same width, so the value does
                  not jitter horizontally when it updates. */}
              <span className="text-h2 tabular-nums">{value}</span>
              {unit ? (
                <span className="text-body text-muted-foreground">{unit}</span>
              ) : null}
            </p>

            {delta || comparisonLabel ? (
              <p className="flex flex-wrap items-center gap-1.5 text-caption">
                {delta ? (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 font-medium tabular-nums',
                      SENTIMENT_CLASS[sentiment],
                    )}
                  >
                    <TrendIcon
                      size={ICON_SIZE.sm}
                      strokeWidth={ICON_STROKE.default}
                      aria-hidden="true"
                    />
                    {delta}
                  </span>
                ) : null}

                {comparisonLabel ? (
                  <span className="text-muted-foreground">{comparisonLabel}</span>
                ) : null}
              </p>
            ) : null}
          </>
        )}

        {chart ? <div className="pt-1">{chart}</div> : null}
      </CardContent>
    </Card>
  );
}
