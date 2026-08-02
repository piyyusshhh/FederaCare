import { Geist, Geist_Mono } from 'next/font/google';

/**
 * Fonts are self-hosted at build time by `next/font`, which removes the
 * render-blocking request to Google's CDN, eliminates the layout shift that
 * comes with a late-loading webfont, and avoids leaking visitor IPs to a
 * third party — the last point matters for a healthcare product.
 *
 * The exported CSS variables are consumed by `--font-sans` / `--font-mono`
 * in `styles/globals.css`.
 */

export const fontSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const fontMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`;
