import type { LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ICON_SIZE, ICON_STROKE } from '@/constants/icons';
import { cn } from '@/utils/cn';

interface StatCardProps extends Omit<ComponentProps<typeof Card>, 'children'> {
  label: string;
  /** Pre-formatted for display. Formatting is the caller's decision. */
  value: ReactNode;
  /** Quiet supporting line under the value. */
  hint?: ReactNode;
  icon?: LucideIcon;
}

/**
 * Stat card — a compact number without trend or delta.
 *
 * Prefer `MetricCard` when change-over-time context matters. Use this when the
 * surface only needs label + value (and optionally a hint or icon).
 */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  className,
  ...props
}: StatCardProps) {
  return (
    <Card className={cn('gap-3', className)} size="sm" {...props}>
      <CardHeader className="grid-cols-[1fr_auto] items-center gap-3">
        <span className="truncate text-label text-muted-foreground uppercase">
          {label}
        </span>

        {Icon ? (
          <span className="flex size-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Icon
              size={ICON_SIZE.sm}
              strokeWidth={ICON_STROKE.default}
              aria-hidden="true"
            />
          </span>
        ) : null}
      </CardHeader>

      <CardContent className="flex flex-col gap-1">
        <p className="text-h3 tabular-nums">{value}</p>
        {hint ? <p className="text-caption text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}
