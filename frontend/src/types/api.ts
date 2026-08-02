/**
 * Wire contract shared with the FederaCare FastAPI backend.
 *
 * Keeping these shapes in one place means a backend contract change surfaces
 * as a compile error here rather than as `undefined` deep inside a component.
 */

/** Envelope produced by the backend's `success_response()` helper. */
export interface ApiSuccessResponse<TData> {
  success: true;
  message: string;
  data: TData;
}

/** Envelope produced by the backend's `AppException` handler. */
export interface ApiErrorResponse {
  success: false;
  message: string;
}

/** A single field error from FastAPI's request validation. */
export interface FastApiValidationIssue {
  loc: (string | number)[];
  msg: string;
  type: string;
}

/**
 * Raised by FastAPI itself rather than by application code: `HTTPException`
 * yields a string `detail`, request validation yields a list of issues.
 */
export interface FastApiErrorResponse {
  detail: string | FastApiValidationIssue[];
}

/** Any error body the backend can realistically return. */
export type ApiErrorBody = ApiErrorResponse | FastApiErrorResponse;

/** Token payload returned by `POST /users/login`. */
export interface AuthTokenResponse {
  access_token: string;
  token_type: 'bearer';
}
