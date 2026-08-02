import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges conditional class names and resolves conflicting Tailwind utilities,
 * so the last-specified utility always wins (e.g. `cn('p-2', 'p-4')` -> `p-4`).
 *
 * This is the single source of truth for class composition across the app.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
