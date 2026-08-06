import type { Metadata } from 'next';
import { Suspense } from 'react';

import { LoadingState } from '@/components/feedback/loading-state';
import { ResetPasswordForm } from '@/features/auth';

export const metadata: Metadata = {
  title: 'Reset password',
  description: 'Choose a new password for your FederaCare account.',
};

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={<LoadingState title="Loading" description="Preparing password reset…" />}
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
