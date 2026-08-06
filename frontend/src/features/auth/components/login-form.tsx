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

import { useLoginMutation } from '../hooks/use-auth-mutations';
import { type LoginFormValues, loginSchema } from '../schemas/auth-schemas';
import { applyApiErrors } from '../utils/apply-api-errors';
import { AuthFormHeader } from './auth-form-header';
import { FormField } from './form-field';

export function LoginForm() {
  const login = useLoginMutation();

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const rememberMe = watch('rememberMe');

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login.mutateAsync(values);
    } catch (error) {
      const message = applyApiErrors(error, setError);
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
        title="Sign in"
        description="Access your federated healthcare workspace with your organisation credentials."
      />

      <form onSubmit={onSubmit} className="flex flex-col gap-form" noValidate>
        {errors.root?.message ? (
          <Alert variant="destructive">
            <AlertTitle>Unable to sign in</AlertTitle>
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

        <FormField
          id="password"
          label="Password"
          error={errors.password?.message}
          labelAside={
            <Link
              href={ROUTES.auth.forgotPassword}
              className="text-caption font-medium text-primary underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          }
        >
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password')}
          />
        </FormField>

        <div className="flex items-center gap-2.5">
          <Checkbox
            id="rememberMe"
            checked={rememberMe}
            onCheckedChange={(checked) =>
              setValue('rememberMe', checked === true, { shouldValidate: true })
            }
          />
          <Label htmlFor="rememberMe" className="text-small font-normal">
            Remember me on this device
          </Label>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={login.isPending}>
          Sign in
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        New to FederaCare?{' '}
        <Link
          href={ROUTES.auth.register}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </m.div>
  );
}
