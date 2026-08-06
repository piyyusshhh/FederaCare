'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { m } from 'framer-motion';
import { CheckCircle2Icon } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { PasswordInput } from '@/components/forms/password-input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { fadeUpVariants, scaleInVariants } from '@/lib/motion';

import { useResetPasswordMutation } from '../hooks/use-auth-mutations';
import {
  type ResetPasswordFormValues,
  resetPasswordSchema,
} from '../schemas/auth-schemas';
import { applyApiErrors } from '../utils/apply-api-errors';
import { AuthFormHeader } from './auth-form-header';
import { FormField } from './form-field';
import { PasswordStrength } from './password-strength';

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const [succeeded, setSucceeded] = useState(false);
  const resetPassword = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');
  const missingToken = !token.trim();

  const onSubmit = handleSubmit(async (values) => {
    try {
      await resetPassword.mutateAsync({
        token,
        password: values.password,
      });
      setSucceeded(true);
    } catch (error) {
      const message = applyApiErrors(error, setError);
      setError('root', {
        type: 'server',
        message: error instanceof Error && error.message ? error.message : message,
      });
    }
  });

  if (succeeded) {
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
          title="Password updated"
          description="Your credentials have been refreshed. Sign in with your new password to continue."
        />

        <Button asChild size="lg" className="w-full">
          <Link href={ROUTES.auth.login}>Continue to sign in</Link>
        </Button>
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
        title="Choose a new password"
        description="Create a strong password for your FederaCare account. You’ll use it the next time you sign in."
      />

      {missingToken ? (
        <Alert variant="warning">
          <AlertTitle>Reset link incomplete</AlertTitle>
          <AlertDescription>
            This page needs a valid token from your email. Request a new link if this one
            is missing or expired.
          </AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={onSubmit} className="flex flex-col gap-form" noValidate>
        {errors.root?.message ? (
          <Alert variant="destructive">
            <AlertTitle>Unable to update password</AlertTitle>
            <AlertDescription>{errors.root.message}</AlertDescription>
          </Alert>
        ) : null}

        <FormField id="password" label="New password" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            autoFocus
            placeholder="Create a strong password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password')}
          />
          <PasswordStrength password={password} className="mt-2" />
        </FormField>

        <FormField
          id="confirmPassword"
          label="Confirm new password"
          error={errors.confirmPassword?.message}
        >
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword ? 'confirmPassword-error' : undefined
            }
            {...register('confirmPassword')}
          />
        </FormField>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={resetPassword.isPending}
          disabled={missingToken}
        >
          Update password
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        <Link
          href={ROUTES.auth.forgotPassword}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Request a new reset link
        </Link>
      </p>
    </m.div>
  );
}
