import type { Metadata } from 'next';
import { Suspense } from 'react';

import { LoadingState } from '@/components/feedback/loading-state';
import { siteConfig } from '@/config/site';
import { LoginForm } from '@/features/auth';

export const metadata: Metadata = {
  title: 'Sign in',
  description: `Sign in to ${siteConfig.name} — federated healthcare intelligence.`,
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={<LoadingState title="Loading" description="Preparing sign in…" />}
    >
      <LoginForm />
    </Suspense>
  );
}
