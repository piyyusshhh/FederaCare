'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { m } from 'framer-motion';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

import { PasswordInput } from '@/components/forms/password-input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/constants/routes';
import { fadeUpVariants } from '@/lib/motion';

import { useRegisterMutation } from '../hooks/use-auth-mutations';
import { type RegisterFormValues, registerSchema } from '../schemas/auth-schemas';
import { applyApiErrors } from '../utils/apply-api-errors';
import { AuthFormHeader } from './auth-form-header';
import { FormField } from './form-field';
import { PasswordStrength } from './password-strength';

export function RegisterForm() {
  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const password = watch('password');
  const acceptTerms = watch('acceptTerms');

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerMutation.mutateAsync({
        full_name: values.fullName,
        email: values.email,
        password: values.password,
      });
    } catch (error) {
      const message = applyApiErrors(error, setError);
      // Backend field names use snake_case; map onto the form field.
      if (error && typeof error === 'object' && 'fieldErrors' in error) {
        const fieldErrors = (error as { fieldErrors: Record<string, string> })
          .fieldErrors;
        if (fieldErrors.full_name) {
          setError('fullName', { type: 'server', message: fieldErrors.full_name });
        }
      }
      setError('root', { type: 'server', message });
    }
  });

  return (
    <m.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={fadeUpVariants}
    >
      <AuthFormHeader
        title="Create your account"
        description="Join your institution on FederaCare. Patient data stays on-premise — only model updates are shared."
      />

      <form onSubmit={onSubmit} className="flex flex-col gap-form" noValidate>
        {errors.root?.message ? (
          <Alert variant="destructive">
            <AlertTitle>Unable to create account</AlertTitle>
            <AlertDescription>{errors.root.message}</AlertDescription>
          </Alert>
        ) : null}

        <FormField id="fullName" label="Full name" error={errors.fullName?.message}>
          <Input
            id="fullName"
            autoComplete="name"
            autoFocus
            placeholder="Dr. Jordan Lee"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
          />
        </FormField>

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

        <FormField id="password" label="Password" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password')}
          />
          <PasswordStrength password={password} className="mt-2" />
        </FormField>

        <FormField
          id="confirmPassword"
          label="Confirm password"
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

        <div className="flex flex-col gap-1.5">
          <div className="flex items-start gap-2.5">
            <Checkbox
              id="acceptTerms"
              className="mt-0.5"
              checked={acceptTerms}
              aria-invalid={Boolean(errors.acceptTerms)}
              onCheckedChange={(checked) =>
                setValue('acceptTerms', checked === true, { shouldValidate: true })
              }
            />
            <Label
              htmlFor="acceptTerms"
              className="text-small leading-relaxed font-normal"
            >
              I agree to the{' '}
              <span className="font-medium text-foreground">Terms of Service</span> and{' '}
              <span className="font-medium text-foreground">Privacy Policy</span>, and
              confirm my organisation authorises this account.
            </Label>
          </div>
          {errors.acceptTerms?.message ? (
            <p
              id="acceptTerms-error"
              role="alert"
              className="text-caption text-destructive"
            >
              {errors.acceptTerms.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={registerMutation.isPending}
        >
          Create account
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        Already have an account?{' '}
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
