import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { toApiError } from '@/services/api-error';

/**
 * The single HTTP client for the FederaCare backend.
 *
 * Feature modules must import this instance rather than calling `axios`
 * directly, so authentication, tracing, timeouts and error normalisation are
 * applied uniformly and stay in one place.
 */

/**
 * Returns the bearer token for the current session, or `null` when signed out.
 *
 * The client deliberately does not read the auth store itself. Injecting a
 * provider keeps the transport layer independent of state management: it
 * avoids a `services -> store -> services` import cycle, and it lets tests
 * supply a token without standing up a store.
 */
type AuthTokenProvider = () => string | null;

let getAuthToken: AuthTokenProvider = () => null;

/** Registered once by the auth feature during app bootstrap. */
export function setAuthTokenProvider(provider: AuthTokenProvider): void {
  getAuthToken = provider;
}

/**
 * Invoked when the backend rejects a request with 401, so the session layer
 * can clear local state and redirect. Kept as a hook for the same reason as
 * the token provider: no dependency from transport onto application state.
 */
type UnauthorizedHandler = () => void;

let onUnauthorized: UnauthorizedHandler = () => {};

export function setUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorized = handler;
}

function createRequestId(): string {
  // `randomUUID` needs a secure context; plain HTTP dev hosts fall back.
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export const httpClient: AxiosInstance = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  timeout: env.NEXT_PUBLIC_API_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

httpClient.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }

  // Correlates a browser action with its backend log line during debugging.
  config.headers.set('X-Request-Id', createRequestId());

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error);

    // Login/register can legitimately return 401 with no session. Only tear
    // down local state when a bearer token was actually attached — that is the
    // expired-session case the UI needs to recover from.
    if (apiError.kind === 'unauthorized' && getAuthToken()) {
      onUnauthorized();
    }

    // Rejecting with the normalised error means no call site ever has to know
    // that Axios was the transport.
    return Promise.reject(apiError);
  },
);

/**
 * Performs a request and unwraps the backend's `{ success, message, data }`
 * envelope, returning just `data`.
 *
 * Every FederaCare endpoint responds with that envelope, so unwrapping here
 * removes a `response.data.data` dance from every service method.
 */
export async function request<TData>(config: AxiosRequestConfig): Promise<TData> {
  const response = await httpClient.request<{ data: TData }>(config);
  return response.data.data;
}
