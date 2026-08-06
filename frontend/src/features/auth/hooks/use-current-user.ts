'use client';

import { useQuery } from '@tanstack/react-query';

import { authApi } from '../api/auth-api';
import { useAuthStore } from '../store/auth-store';
import { authQueryKeys } from './query-keys';

export function useCurrentUser() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const setUser = useAuthStore((state) => state.setUser);

  return useQuery({
    queryKey: authQueryKeys.me(),
    queryFn: async () => {
      const user = await authApi.me();
      setUser(user);
      return user;
    },
    enabled: Boolean(accessToken),
    meta: { suppressGlobalError: true },
  });
}
