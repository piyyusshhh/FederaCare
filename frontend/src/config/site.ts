import { env } from '@/config/env';

/**
 * Single source of truth for product identity. Metadata, document titles and
 * any future marketing surface read from here so the name and description
 * cannot drift between the tab title, OG tags and the UI.
 */
export const siteConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  shortName: 'FederaCare',
  url: env.NEXT_PUBLIC_APP_URL,
  /** One-line positioning statement. Used in the stacked logo lockup. */
  tagline: 'Federated Healthcare Intelligence',
  description:
    'Privacy-preserving federated learning platform that lets hospitals train shared clinical models without moving patient data.',
  locale: 'en',
  /** Fallback title used before a route supplies its own. */
  titleTemplate: '%s · FederaCare',
} as const;

export type SiteConfig = typeof siteConfig;
