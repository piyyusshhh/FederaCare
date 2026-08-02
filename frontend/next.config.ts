import type { NextConfig } from 'next';

/**
 * Baseline security headers.
 *
 * A healthcare product is a high-value target, and these are the cheapest
 * mitigations available — a handful of response headers that close off
 * clickjacking, MIME sniffing and referrer leakage before any application code
 * runs.
 *
 * A Content-Security-Policy is deliberately not set here. Doing it properly
 * requires per-request nonces issued from middleware; a static policy strict
 * enough to be useful would break Next.js inline scripts, and one loose enough
 * to work would provide little protection. It is tracked as follow-up work.
 */
const securityHeaders = [
  // Blocks the page from being framed, defeating clickjacking overlays.
  { key: 'X-Frame-Options', value: 'DENY' },

  // Stops the browser from re-interpreting a response as a different content
  // type, which is how an uploaded file becomes executable script.
  { key: 'X-Content-Type-Options', value: 'nosniff' },

  // Sends the full URL only to same-origin destinations. Patient and record
  // identifiers frequently live in the path and must not leak cross-origin.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },

  // Drops access to device APIs this product does not use.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },

  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Removes the `X-Powered-By: Next.js` header, which advertises the stack and
  // its version to anyone scanning.
  poweredByHeader: false,

  /**
   * Generates a minimal self-contained server bundle with only the traced
   * production dependencies, which keeps the Docker image small and matches
   * how the backend is already containerised.
   */
  output: 'standalone',

  /**
   * Makes `href` a checked type derived from the actual route tree, so a typo
   * or a deleted page becomes a compile error instead of a runtime 404.
   */
  typedRoutes: true,

  experimental: {
    /**
     * These packages re-export everything through a single barrel file, so
     * importing one symbol pulls the whole library into the graph. Next.js
     * rewrites such imports to their concrete submodules at build time, which
     * keeps `radix-ui` and `recharts` out of routes that never render them.
     */
    optimizePackageImports: ['radix-ui', 'recharts', 'date-fns', '@tanstack/react-table'],
  },

  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
