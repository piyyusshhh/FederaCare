'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { m } from 'framer-motion';
import { CheckCircle2Icon, ClockIcon, MailWarningIcon, XCircleIcon } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { type BaseSyntheticEvent, useEffect, useState } from 'react';
import { type FieldErrors, useForm, type UseFormRegister } from 'react-hook-form';

import { LoadingState } from '@/components/feedback/loading-state';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { ROUTES } from '@/constants/routes';
import { fadeUpVariants, scaleInVariants } from '@/lib/motion';

import { authApi, type EmailVerificationStatus } from '../api/auth-api';
import { useResendVerificationMutation } from '../hooks/use-auth-mutations';
import {
  type ResendVerificationFormValues,
  resendVerificationSchema,
} from '../schemas/auth-schemas';
import { applyApiErrors } from '../utils/apply-api-errors';
import { AuthFormHeader } from './auth-form-header';
import { FormField } from './form-field';

export function VerifyEmailPanel() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const emailHint = searchParams.get('email') ?? '';

  const [status, setStatus] = useState<EmailVerificationStatus>(
    token ? 'pending' : 'pending',
  );
  const [hasAttempted, setHasAttempted] = useState(false);
  const [resentTo, setResentTo] = useState<string | null>(null);

  const verifyMutation = useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: (value: string) => authApi.verifyEmail({ token: value }),
    onSuccess: (result) => {
      setStatus(result.status);
      setHasAttempted(true);
    },
    onError: () => {
      setStatus('invalid');
      setHasAttempted(true);
    },
  });

  const resend = useResendVerificationMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResendVerificationFormValues>({
    resolver: zodResolver(resendVerificationSchema),
    defaultValues: { email: emailHint },
  });

  useEffect(() => {
    if (!token) {
      setStatus('pending');
      setHasAttempted(true);
      return;
    }

    void verifyMutation.mutateAsync(token);
    // Run once for the token present on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional mount verify
  }, [token]);

  const onResend = handleSubmit(async (values) => {
    try {
      const result = await resend.mutateAsync(values.email);
      setResentTo(result.email);
    } catch (error) {
      const message = applyApiErrors(error, setError);
      setError('root', { type: 'server', message });
    }
  });

  if (token && !hasAttempted) {
    return (
      <div className="flex flex-col gap-6">
        <LoadingState
          title="Verifying your email"
          description="Confirming this secure link with FederaCare…"
        />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  if (status === 'verified') {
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
          title="Email verified"
          description="Your address is confirmed. You can sign in and access your workspace."
        />
        <Button asChild size="lg" className="w-full">
          <Link href={ROUTES.auth.login}>Continue to sign in</Link>
        </Button>
      </m.div>
    );
  }

  if (status === 'expired') {
    return (
      <m.div
        className="flex flex-col gap-8"
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-warning-subtle text-warning-subtle-foreground">
          <ClockIcon className="size-6" aria-hidden="true" />
        </div>
        <AuthFormHeader
          title="Link expired"
          description="This verification link is no longer valid. Request a fresh email below."
        />
        <ResendForm
          register={register}
          errors={errors}
          onResend={onResend}
          loading={resend.isPending}
          resentTo={resentTo}
        />
      </m.div>
    );
  }

  if (status === 'invalid') {
    return (
      <m.div
        className="flex flex-col gap-8"
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-destructive-subtle text-destructive-subtle-foreground">
          <XCircleIcon className="size-6" aria-hidden="true" />
        </div>
        <AuthFormHeader
          title="Invalid verification link"
          description="We couldn’t verify this link. It may already have been used, or the token is malformed."
        />
        <ResendForm
          register={register}
          errors={errors}
          onResend={onResend}
          loading={resend.isPending}
          resentTo={resentTo}
        />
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
      <div className="flex size-12 items-center justify-center rounded-full bg-info-subtle text-info-subtle-foreground">
        <MailWarningIcon className="size-6" aria-hidden="true" />
      </div>
      <AuthFormHeader
        title="Verify your email"
        description="We’ve sent a confirmation link to your inbox. Open it to activate your FederaCare account, or resend below."
      />
      <Alert variant="info">
        <AlertTitle>Verification pending</AlertTitle>
        <AlertDescription>
          Links expire after 24 hours. Check spam if you don’t see the message within a
          few minutes.
        </AlertDescription>
      </Alert>
      <ResendForm
        register={register}
        errors={errors}
        onResend={onResend}
        loading={resend.isPending}
        resentTo={resentTo}
      />
      <p className="text-center text-small text-muted-foreground">
        <Link
          href={ROUTES.auth.login}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </m.div>
  );
}

function ResendForm({
  register,
  errors,
  onResend,
  loading,
  resentTo,
}: {
  register: UseFormRegister<ResendVerificationFormValues>;
  errors: FieldErrors<ResendVerificationFormValues>;
  onResend: (event?: BaseSyntheticEvent) => Promise<void>;
  loading: boolean;
  resentTo: string | null;
}) {
  return (
    <form onSubmit={onResend} className="flex flex-col gap-form" noValidate>
      {resentTo ? (
        <Alert variant="success">
          <AlertTitle>Email sent</AlertTitle>
          <AlertDescription>
            A new verification link is on its way to {resentTo}.
          </AlertDescription>
        </Alert>
      ) : null}

      {errors.root?.message ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to resend</AlertTitle>
          <AlertDescription>{errors.root.message}</AlertDescription>
        </Alert>
      ) : null}

      <FormField id="email" label="Work email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@hospital.org"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" loading={loading}>
        Resend verification email
      </Button>
    </form>
  );
}
