'use client';

import type { ReactNode } from 'react';

import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AuthSessionProvider } from '@/features/auth';
import { MotionProvider } from '@/providers/motion-provider';
import { QueryProvider } from '@/providers/query-provider';
import { ThemeProvider } from '@/providers/theme-provider';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Composes every global provider into a single boundary.
 *
 * Nesting order is deliberate: `ThemeProvider` is outermost because the
 * `Toaster` reads the resolved theme to pick its own palette. Keeping the
 * composition here rather than in `app/layout.tsx` lets the root layout stay a
 * server component — only this subtree is marked `'use client'`, so pages and
 * layouts above it can still render on the server.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <MotionProvider>
          <TooltipProvider>
            <AuthSessionProvider>
              {children}
              <Toaster position="bottom-right" closeButton richColors />
            </AuthSessionProvider>
          </TooltipProvider>
        </MotionProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
