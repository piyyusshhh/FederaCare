'use client';

import { m } from 'framer-motion';
import { LockIcon, NetworkIcon, ShieldCheckIcon } from 'lucide-react';

import { Logo } from '@/components/common/logo';
import { siteConfig } from '@/config/site';
import {
  drawVariants,
  fadeUpVariants,
  scaleInVariants,
  staggerContainerVariants,
  TRANSITION,
} from '@/lib/motion';

const TRUST = [
  {
    icon: ShieldCheckIcon,
    label: 'HIPAA-ready architecture',
  },
  {
    icon: LockIcon,
    label: 'End-to-end encrypted sessions',
  },
  {
    icon: NetworkIcon,
    label: 'Data never leaves the hospital',
  },
] as const;

/**
 * Left rail of the auth shell — brand, product story, and a quiet federation
 * diagram. Intentionally distinct from the marketing hero so the landing page
 * stays untouched while auth still feels on-brand.
 */
export function AuthBrandPanel() {
  return (
    <aside className="relative hidden min-h-svh flex-col justify-between overflow-hidden border-r border-white/10 bg-[linear-gradient(160deg,var(--royal-950)_0%,var(--indigo-950)_42%,var(--neutral-950)_100%)] px-10 py-10 text-white lg:flex xl:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, oklch(0.72 0.135 199 / 18%), transparent 42%), radial-gradient(circle at 80% 70%, oklch(0.532 0.212 264 / 22%), transparent 40%)',
        }}
      />

      <m.div
        className="relative z-10"
        initial="hidden"
        animate="visible"
        variants={staggerContainerVariants(0.06, 0.05)}
      >
        <m.div variants={fadeUpVariants}>
          <Logo
            variant="mono"
            size="md"
            className="text-white"
            aria-label={siteConfig.name}
          />
        </m.div>

        <m.p
          variants={fadeUpVariants}
          className="mt-10 max-w-sm text-[1.65rem] leading-snug font-semibold tracking-[-0.03em] text-balance text-white"
        >
          Clinical intelligence without moving patient data.
        </m.p>

        <m.p
          variants={fadeUpVariants}
          className="mt-4 max-w-sm text-small leading-relaxed text-white/70"
        >
          Hospitals train shared models locally. FederaCare aggregates what matters —
          never the records themselves.
        </m.p>
      </m.div>

      <m.svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 360 220"
        className="relative z-10 mx-auto mt-12 w-full max-w-md"
        initial="hidden"
        animate="visible"
        variants={staggerContainerVariants(0.08, 0.15)}
      >
        <m.ellipse
          cx="180"
          cy="110"
          rx="140"
          ry="62"
          className="stroke-white/20"
          strokeWidth="1"
          fill="none"
          variants={drawVariants}
        />
        {[
          { x: 180, y: 48 },
          { x: 292, y: 110 },
          { x: 180, y: 172 },
          { x: 68, y: 110 },
        ].map((node) => (
          <g key={`${node.x}-${node.y}`}>
            <m.line
              x1={node.x}
              y1={node.y}
              x2="180"
              y2="110"
              className="stroke-brand-accent/60"
              strokeWidth="1.25"
              variants={drawVariants}
            />
            <m.circle
              cx={node.x}
              cy={node.y}
              r="7"
              className="fill-transparent stroke-white/80"
              strokeWidth="1.75"
              variants={scaleInVariants}
            />
          </g>
        ))}
        <m.circle
          cx="180"
          cy="110"
          r="10"
          className="fill-brand-accent"
          variants={scaleInVariants}
        />
      </m.svg>

      <m.ul
        className="relative z-10 mt-12 flex flex-col gap-3"
        initial="hidden"
        animate="visible"
        variants={staggerContainerVariants(0.05, 0.35)}
      >
        {TRUST.map(({ icon: Icon, label }) => (
          <m.li
            key={label}
            variants={fadeUpVariants}
            transition={TRANSITION.entrance}
            className="flex items-center gap-3 text-small text-white/80"
          >
            <span className="flex size-8 items-center justify-center rounded-md border border-white/10 bg-white/5">
              <Icon className="size-3.5 text-brand-accent" aria-hidden="true" />
            </span>
            {label}
          </m.li>
        ))}
      </m.ul>
    </aside>
  );
}
