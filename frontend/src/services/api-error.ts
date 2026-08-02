import axios from 'axios';

import type { ApiErrorBody, FastApiValidationIssue } from '@/types/api';

/**
 * Every failure mode the UI needs to distinguish.
 *
 * Components should branch on `kind`, never on raw HTTP status codes: the kind
 * is stable, whereas the backend may legitimately move an error from 400 to
 * 422 without the user-facing behaviour changing.
 */
export type ApiErrorKind =
  | 'network'
  | 'timeout'
  | 'canceled'
  | 'unauthorized'
  | 'forbidden'
  | 'notFound'
  | 'conflict'
  | 'validation'
  | 'server'
  | 'unknown';

/** Field-level errors, keyed by form field name, ready for React Hook Form. */
export type FieldErrors = Record<string, string>;

const STATUS_TO_KIND: Readonly<Record<number, ApiErrorKind>> = {
  400: 'validation',
  401: 'unauthorized',
  403: 'forbidden',
  404: 'notFound',
  409: 'conflict',
  422: 'validation',
};

const FALLBACK_MESSAGES: Readonly<Record<ApiErrorKind, string>> = {
  network: 'Unable to reach the server. Check your connection and try again.',
  timeout: 'The server took too long to respond. Please try again.',
  canceled: 'The request was cancelled.',
  unauthorized: 'Your session has expired. Please sign in again.',
  forbidden: 'You do not have permission to perform this action.',
  notFound: 'The requested resource could not be found.',
  conflict: 'That resource already exists.',
  validation: 'Some of the submitted values are invalid.',
  server: 'Something went wrong on our end. Please try again shortly.',
  unknown: 'An unexpected error occurred.',
};

/**
 * A transport-agnostic error.
 *
 * Axios errors leak implementation details (`error.response?.data?.detail[0].msg`)
 * into every call site. Normalising once at the boundary means UI code only
 * ever sees `kind`, `message` and `fieldErrors`, and swapping Axios for `fetch`
 * would not touch a single component.
 */
export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | null;
  readonly fieldErrors: FieldErrors;
  readonly requestId: string | null;

  constructor(params: {
    kind: ApiErrorKind;
    message: string;
    status?: number | null;
    fieldErrors?: FieldErrors;
    requestId?: string | null;
    cause?: unknown;
  }) {
    super(params.message, { cause: params.cause });
    this.name = 'ApiError';
    this.kind = params.kind;
    this.status = params.status ?? null;
    this.fieldErrors = params.fieldErrors ?? {};
    this.requestId = params.requestId ?? null;
  }

  /** True when retrying the exact same request could plausibly succeed. */
  get isRetryable(): boolean {
    return this.kind === 'network' || this.kind === 'timeout' || this.kind === 'server';
  }

  static is(error: unknown): error is ApiError {
    return error instanceof ApiError;
  }
}

function isValidationIssueList(value: unknown): value is FastApiValidationIssue[] {
  return (
    Array.isArray(value) &&
    value.every(
      (issue) =>
        typeof issue === 'object' &&
        issue !== null &&
        'msg' in issue &&
        'loc' in issue &&
        Array.isArray((issue as FastApiValidationIssue).loc),
    )
  );
}

/**
 * FastAPI reports the location as `["body", "email"]`; the form only knows
 * about `email`, so the leading source segment is dropped.
 */
function toFieldErrors(issues: FastApiValidationIssue[]): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const issue of issues) {
    const [, ...path] = issue.loc;
    const field = path.join('.') || 'root';

    fieldErrors[field] ??= issue.msg;
  }

  return fieldErrors;
}

function extractMessage(body: unknown): {
  message: string | null;
  fieldErrors: FieldErrors;
} {
  if (typeof body !== 'object' || body === null) {
    return { message: null, fieldErrors: {} };
  }

  const payload = body as Partial<ApiErrorBody>;

  if ('message' in payload && typeof payload.message === 'string') {
    return { message: payload.message, fieldErrors: {} };
  }

  if ('detail' in payload) {
    if (typeof payload.detail === 'string') {
      return { message: payload.detail, fieldErrors: {} };
    }

    if (isValidationIssueList(payload.detail)) {
      const fieldErrors = toFieldErrors(payload.detail);
      return { message: payload.detail[0]?.msg ?? null, fieldErrors };
    }
  }

  return { message: null, fieldErrors: {} };
}

/** Converts anything thrown by the HTTP layer into an {@link ApiError}. */
export function toApiError(error: unknown): ApiError {
  if (ApiError.is(error)) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new ApiError({
      kind: 'canceled',
      message: FALLBACK_MESSAGES.canceled,
      cause: error,
    });
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return new ApiError({
        kind: 'timeout',
        message: FALLBACK_MESSAGES.timeout,
        cause: error,
      });
    }

    // No response at all means the request never reached the server: DNS
    // failure, CORS rejection, offline client, or the API being down.
    if (!error.response) {
      return new ApiError({
        kind: 'network',
        message: FALLBACK_MESSAGES.network,
        cause: error,
      });
    }

    const { status, data, headers } = error.response;
    const kind: ApiErrorKind =
      STATUS_TO_KIND[status] ?? (status >= 500 ? 'server' : 'unknown');
    const { message, fieldErrors } = extractMessage(data);

    return new ApiError({
      kind,
      status,
      fieldErrors,
      message: message ?? FALLBACK_MESSAGES[kind],
      requestId:
        typeof headers?.['x-request-id'] === 'string' ? headers['x-request-id'] : null,
      cause: error,
    });
  }

  return new ApiError({
    kind: 'unknown',
    message: error instanceof Error ? error.message : FALLBACK_MESSAGES.unknown,
    cause: error,
  });
}
