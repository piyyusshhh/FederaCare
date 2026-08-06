import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface AuthFormHeaderProps {
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
}

export function AuthFormHeader({
  title,
  description,
  className,
  children,
}: AuthFormHeaderProps) {
  return (
    <header className={cn('flex flex-col gap-2', className)}>
      <h1 className="text-h2 tracking-[-0.03em] text-foreground">{title}</h1>
      <p className="text-body text-pretty text-muted-foreground">{description}</p>
      {children}
    </header>
  );
}
