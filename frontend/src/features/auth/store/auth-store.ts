'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthUser } from '@/types/api';

import { decodeAccessToken, isTokenExpired } from '../utils/jwt';
import { AUTH_SESSION_KEY, authSessionStorage } from '../utils/session-storage';

interface AuthState {
  accessToken: string | null;
  /** Reserved — backend does not issue refresh tokens yet. */
  refreshToken: string | null;
  user: AuthUser | null;
  rememberMe: boolean;
  /** False until persisted state has been rehydrated from storage. */
  hasHydrated: boolean;
}

interface AuthActions {
  setSession: (params: {
    accessToken: string;
    refreshToken?: string | null;
    rememberMe?: boolean;
    user?: AuthUser | null;
  }) => void;
  setUser: (user: AuthUser | null) => void;
  clearSession: () => void;
  setHasHydrated: (value: boolean) => void;
  getAccessToken: () => string | null;
}

export type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
  rememberMe: true,
  hasHydrated: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setSession: ({ accessToken, refreshToken = null, rememberMe, user }) => {
        const nextUser = user ?? decodeAccessToken(accessToken);

        set((state) => ({
          accessToken,
          refreshToken,
          user: nextUser,
          rememberMe: rememberMe ?? state.rememberMe,
        }));
      },

      setUser: (user) => set({ user }),

      clearSession: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
        }),

      setHasHydrated: (value) => set({ hasHydrated: value }),

      getAccessToken: () => {
        const token = get().accessToken;
        if (!token) return null;
        if (isTokenExpired(token)) {
          get().clearSession();
          return null;
        }
        return token;
      },
    }),
    {
      name: AUTH_SESSION_KEY,
      storage: createJSONStorage(() => authSessionStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        rememberMe: state.rememberMe,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);

        if (state?.accessToken && isTokenExpired(state.accessToken)) {
          state.clearSession();
        }
      },
    },
  ),
);

/** Selector helpers used outside React (HTTP bootstrap, route guards). */
export function getAuthAccessToken(): string | null {
  return useAuthStore.getState().getAccessToken();
}

export function clearAuthSession(): void {
  useAuthStore.getState().clearSession();
}
