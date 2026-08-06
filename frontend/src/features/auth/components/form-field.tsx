import type { ReactNode } from 'react';

import { Label } from '@/components/ui/label';
import { cn } from '@/utils/cn';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
  /** Optional trailing control in the label row (e.g. Forgot password). */
  labelAside?: ReactNode | undefined;
}

export function FormField({
  id,
  label,
  error,
  hint,
  className,
  children,
  labelAside,
}: FormFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        {labelAside}
      </div>
      {/* Clone description id onto the control via aria props from the parent. */}
      <div
        data-invalid={error ? 'true' : undefined}
        className="contents"
        // Consumers pass aria-invalid / aria-describedby on the control itself.
        {...(describedBy ? { 'data-describedby': describedBy } : {})}
      >
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-caption text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-caption text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
