/**
 * Namespaced browser-storage keys.
 *
 * The `federacare:` prefix prevents collisions with other apps on the same
 * origin, and the version suffix lets a persisted shape change without having
 * to migrate — the old key is simply no longer read.
 */
const NAMESPACE = 'federacare';

export const STORAGE_KEYS = {
  uiPreferences: `${NAMESPACE}:ui:v1`,
  theme: `${NAMESPACE}:theme`,
  /** Access / refresh tokens and remember-me preference. */
  authSession: `${NAMESPACE}:auth:v1`,
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
