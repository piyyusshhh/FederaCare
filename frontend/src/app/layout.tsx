import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';

import { SkipToContent } from '@/components/layout/skip-to-content';
import { env, isProduction } from '@/config/env';
import { siteConfig } from '@/config/site';
import { fontVariables } from '@/lib/fonts';
import { AppProviders } from '@/providers/app-providers';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Nothing in this product is public, and staging copies must never compete
  // with production in search results.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    locale: siteConfig.locale,
  },
};

export const viewport: Viewport = {
  // Matches `--background` in each theme so the browser chrome and the address
  // bar tint blend with the page instead of flashing white on scroll.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'oklch(1 0 0)' },
    { media: '(prefers-color-scheme: dark)', color: 'oklch(0.145 0.008 250)' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
  // Pinch-zoom stays enabled: capping it fails WCAG 1.4.4 (Resize Text).
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    /**
     * Two things are deliberate on `<html>`.
     *
     * `suppressHydrationWarning` is required by `next-themes`: its pre-paint
     * script adds the theme class before React hydrates, so the server and
     * client markup legitimately differ on this one element.
     *
     * The font variables belong here rather than on `<body>` because
     * `base.css` applies `font-sans` to `<html>`, and custom properties only
     * inherit downwards — declared a level lower they would be unresolved at
     * the point the font stack is read, silently falling back to the system
     * UI font.
     */
    <html lang={siteConfig.locale} className={fontVariables} suppressHydrationWarning>
      <body
        className="min-h-svh antialiased"
        data-environment={isProduction ? undefined : env.NEXT_PUBLIC_ENVIRONMENT}
      >
        <SkipToContent />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
