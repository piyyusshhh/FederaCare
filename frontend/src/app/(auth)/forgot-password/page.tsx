import type { Metadata } from 'next';

import { ForgotPasswordForm } from '@/features/auth';

export const metadata: Metadata = {
  title: 'Forgot password',
  description: 'Request a secure link to reset your FederaCare password.',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
