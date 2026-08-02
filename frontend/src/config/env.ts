import { z } from 'zod';

/**
 * Validated, strongly typed access to environment configuration.
 *
 * Reading `process.env` directly gives you `string | undefined` everywhere and
 * defers failures to runtime — typically as a blank screen in production after
 * a missing variable in a deploy. Parsing once at module load turns that into
 * an immediate, descriptive crash at build/boot time instead.
 *
 * Only `NEXT_PUBLIC_*` variables belong here: this module is reachable from
 * client components, so anything added must be safe to ship to a browser.
 * Server-only secrets must never be introduced into this file.
 */

const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('FederaCare'),

  /** Absolute origin of this frontend. Used for metadata, canonical URLs and OG tags. */
  NEXT_PUBLIC_APP_URL: z.url(),

  /** Absolute base URL of the FastAPI backend, including any version prefix. */
  NEXT_PUBLIC_API_BASE_URL: z.url(),

  /** Abort in-flight requests after this many milliseconds. */
  NEXT_PUBLIC_API_TIMEOUT_MS: z.coerce.number().int().positive().default(20_000),

  /**
   * Deployment tier. Distinct from `NODE_ENV`, which only describes how the
   * bundle was compiled — a staging deploy is a production build.
   */
  NEXT_PUBLIC_ENVIRONMENT: z
    .enum(['development', 'staging', 'production'])
    .default('development'),

  /** Mounts the TanStack Query devtools overlay. */
  NEXT_PUBLIC_ENABLE_QUERY_DEVTOOLS: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
});

/**
 * Next.js inlines `process.env.NEXT_PUBLIC_*` at build time by statically
 * analysing the source, so every key must be written out literally.
 * Destructuring or dynamic indexing silently yields `undefined` in the browser.
 */
const rawEnv = {
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_API_TIMEOUT_MS: process.env.NEXT_PUBLIC_API_TIMEOUT_MS,
  NEXT_PUBLIC_ENVIRONMENT: process.env.NEXT_PUBLIC_ENVIRONMENT,
  NEXT_PUBLIC_ENABLE_QUERY_DEVTOOLS: process.env.NEXT_PUBLIC_ENABLE_QUERY_DEVTOOLS,
};

const parsed = envSchema.safeParse(rawEnv);

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');

  throw new Error(
    `Invalid environment configuration.\n${issues}\n\nCopy .env.example to .env.local and fill in the missing values.`,
  );
}

export const env = Object.freeze(parsed.data);

export type Env = typeof env;

export const isProduction = env.NEXT_PUBLIC_ENVIRONMENT === 'production';
export const isDevelopment = env.NEXT_PUBLIC_ENVIRONMENT === 'development';
