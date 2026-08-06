'use client';

import { cn } from '@/utils/cn';

import { evaluatePasswordStrength } from '../utils/password-strength';

interface PasswordStrengthProps {
  password: string;
  className?: string;
}

const BAR_TONES = [
  'bg-destructive',
  'bg-destructive',
  'bg-warning',
  'bg-success',
  'bg-success',
] as const;

export function PasswordStrength({ password, className }: PasswordStrengthProps) {
  const strength = evaluatePasswordStrength(password);

  if (!password) return null;

  return (
    <div className={cn('flex flex-col gap-2', className)} aria-live="polite">
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className={cn(
              'h-1 flex-1 rounded-full bg-muted transition-colors duration-200',
              index < strength.score && BAR_TONES[strength.score],
            )}
          />
        ))}
      </div>
      <p className="text-caption text-muted-foreground">
        Strength: <span className="font-medium text-foreground">{strength.label}</span>
        {' · '}
        Use 8+ characters with upper, lower, and a number.
      </p>
    </div>
  );
}
