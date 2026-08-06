'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import { ROUTES } from '@/constants/routes';

import {
  authApi,
  type ForgotPasswordPayload,
  type LoginPayload,
  type RegisterPayload,
  type ResetPasswordPayload,
} from '../api/auth-api';
import { useAuthStore } from '../store/auth-store';
import { authQueryKeys } from './query-keys';

function resolvePostLoginPath(next: string | null): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) {
    return ROUTES.dashboard.root;
  }
  return next;
}

export function useLoginMutation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: async (values: LoginPayload & { rememberMe: boolean }) => {
      const tokens = await authApi.login({
        email: values.email,
        password: values.password,
      });

      setSession({
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token ?? null,
        rememberMe: values.rememberMe,
      });

      const user = await authApi.me().catch(() => null);
      if (user) {
        useAuthStore.getState().setUser(user);
      }

      return tokens;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authQueryKeys.all });
      toast.success('Welcome back', {
        description: 'You are signed in to FederaCare.',
      });
      router.replace(resolvePostLoginPath(searchParams.get('next')));
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();

  return useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: () => {
      toast.success('Account created', {
        description: 'Sign in with your new credentials to continue.',
      });
      router.replace(ROUTES.auth.login);
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: (payload: ForgotPasswordPayload) => authApi.requestPasswordReset(payload),
  });
}

export function useResetPasswordMutation() {
  return useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: (payload: ResetPasswordPayload) => authApi.resetPassword(payload),
  });
}

export function useResendVerificationMutation() {
  return useMutation({
    meta: { suppressGlobalError: true },
    mutationFn: (email: string) => authApi.resendVerificationEmail(email),
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return () => {
    clearSession();
    queryClient.clear();
    toast.success('Signed out');
    router.replace(ROUTES.auth.login);
  };
}
