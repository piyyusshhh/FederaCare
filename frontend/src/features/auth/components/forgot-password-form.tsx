'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { m } from 'framer-motion';
import { CheckCircle2Icon, MailIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/constants/routes';
import { fadeUpVariants, scaleInVariants } from '@/lib/motion';

import { useForgotPasswordMutation } from '../hooks/use-auth-mutations';
import {
  type ForgotPasswordFormValues,
  forgotPasswordSchema,
} from '../schemas/auth-schemas';
import { applyApiErrors } from '../utils/apply-api-errors';
import { AuthFormHeader } from './auth-form-header';
import { FormField } from './form-field';

export function ForgotPasswordForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const forgotPassword = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const result = await forgotPassword.mutateAsync(values);
      setSubmittedEmail(result.email);
    } catch (error) {
      const message = applyApiErrors(error, setError);
      setError('root', { type: 'server', message });
    }
  });

  if (submittedEmail) {
    return (
      <m.div
        className="flex flex-col gap-8"
        initial="hidden"
        animate="visible"
        variants={scaleInVariants}
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-success-subtle text-success-subtle-foreground">
          <CheckCircle2Icon className="size-6" aria-hidden="true" />
        </div>

        <AuthFormHeader
          title="Check your email"
          description={`If an account exists for ${submittedEmail}, we sent a secure link to reset your password. The link expires in 60 minutes.`}
        />

        <Alert variant="info">
          <MailIcon />
          <AlertTitle>Didn’t receive it?</AlertTitle>
          <AlertDescription>
            Check spam, or try again with the email your organisation registered.
          </AlertDescription>
        </Alert>

        <div className="flex flex-col gap-3">
          <Button type="button" variant="outline" onClick={() => setSubmittedEmail(null)}>
            Try another email
          </Button>
          <Button asChild variant="ghost">
            <Link href={ROUTES.auth.login}>Back to sign in</Link>
          </Button>
        </div>
      </m.div>
    );
  }

  return (
    <m.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={fadeUpVariants}
    >
      <AuthFormHeader
        title="Reset your password"
        description="Enter the email associated with your FederaCare account and we’ll send a secure reset link."
      />

      <form onSubmit={onSubmit} className="flex flex-col gap-form" noValidate>
        {errors.root?.message ? (
          <Alert variant="destructive">
            <AlertTitle>Unable to send reset link</AlertTitle>
            <AlertDescription>{errors.root.message}</AlertDescription>
          </Alert>
        ) : null}

        <FormField id="email" label="Work email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            autoFocus
            placeholder="you@hospital.org"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
        </FormField>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={forgotPassword.isPending}
        >
          Send reset link
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        Remembered your password?{' '}
        <Link
          href={ROUTES.auth.login}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </m.div>
  );
}
