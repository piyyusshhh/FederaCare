import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';

import { ApiError } from '@/services/api-error';

/**
 * Maps a normalised {@link ApiError} onto React Hook Form field errors and
 * returns the remaining form-level message (if any).
 */
export function applyApiErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
): string {
  if (!ApiError.is(error)) {
    return error instanceof Error ? error.message : 'Something went wrong.';
  }

  const entries = Object.entries(error.fieldErrors);

  for (const [field, message] of entries) {
    setError(field as Path<TFieldValues>, { type: 'server', message });
  }

  return error.message;
}
