import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';
import { RegisterForm } from '@/features/auth';

export const metadata: Metadata = {
  title: 'Create account',
  description: `Create your ${siteConfig.name} account.`,
};

export default function RegisterPage() {
  return <RegisterForm />;
}
