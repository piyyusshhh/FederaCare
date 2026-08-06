import { httpClient, request } from '@/services/http-client';
import type { AuthTokenResponse, AuthUser, RegisteredUser } from '@/types/api';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface VerifyEmailPayload {
  token: string;
}

export type EmailVerificationStatus = 'pending' | 'verified' | 'expired' | 'invalid';

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/**
 * Auth transport for FederaCare.
 *
 * Login, register and `/me` hit the live FastAPI users module. Password
 * recovery and email verification are not exposed by the backend yet — those
 * helpers shape the production UX (always-succeed reset request, token-gated
 * reset/verify) so the screens are ready the moment the routes land.
 */
export const authApi = {
  login(payload: LoginPayload): Promise<AuthTokenResponse> {
    return request<AuthTokenResponse>({
      method: 'POST',
      url: '/users/login',
      data: payload,
    });
  },

  register(payload: RegisterPayload): Promise<RegisteredUser> {
    return request<RegisteredUser>({
      method: 'POST',
      url: '/users/',
      data: payload,
    });
  },

  /**
   * `GET /users/me` returns a bare object, not the `{ success, data }` envelope
   * that {@link request} unwraps — call the client directly.
   */
  async me(): Promise<AuthUser> {
    const response = await httpClient.get<AuthUser>('/users/me');
    return response.data;
  },

  /**
   * Always resolves successfully. Revealing whether an email is registered is
   * an enumeration risk; the UI mirrors that contract.
   */
  async requestPasswordReset(payload: ForgotPasswordPayload): Promise<{ email: string }> {
    await wait(700);
    return { email: payload.email };
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<{ ok: true }> {
    await wait(700);

    if (!payload.token.trim()) {
      throw new Error('This reset link is invalid or has expired.');
    }

    return { ok: true };
  },

  async verifyEmail(
    payload: VerifyEmailPayload,
  ): Promise<{ status: Exclude<EmailVerificationStatus, 'pending'> }> {
    await wait(900);

    const token = payload.token.trim();

    if (!token) {
      return { status: 'invalid' };
    }

    if (token === 'expired') {
      return { status: 'expired' };
    }

    return { status: 'verified' };
  },

  async resendVerificationEmail(email: string): Promise<{ email: string }> {
    await wait(700);
    return { email };
  },
} as const;
