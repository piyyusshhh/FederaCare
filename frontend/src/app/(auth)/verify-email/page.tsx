import type { Metadata } from 'next';
import { Suspense } from 'react';

import { LoadingState } from '@/components/feedback/loading-state';
import { VerifyEmailPanel } from '@/features/auth';

export const metadata: Metadata = {
  title: 'Verify email',
  description: 'Confirm your email address for FederaCare.',
};

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <LoadingState title="Loading" description="Checking verification status…" />
      }
    >
      <VerifyEmailPanel />
    </Suspense>
  );
}
