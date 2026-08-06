/**
 * Ultra-subtle connected-node field behind the hero.
 *
 * An irregular graph, not a grid. A cartesian lattice reads as graph paper the
 * moment you notice it; a sparse, slightly uneven network reads as atmosphere
 * — the same topology as the product, felt rather than counted.
 *
 * Opacity is pinned at ~4% in light mode and ~3.5% in dark. Those numbers are
 * the brief: below ~3% the field disappears on retina; above ~6% it starts to
 * compete with type. Theme-scoped via `currentColor` + Tailwind opacity so the
 * field always inherits the active foreground without hardcoded greys.
 *
 * Static SVG. No animation, no images, no paint loop — a background that moves
 * is a background that asks for attention it has not earned.
 */
export function HeroNodeField() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] w-full text-foreground opacity-[0.04] dark:opacity-[0.035]"
    >
      <defs>
        {/*
          Soft falloff from the top centre. Without the mask the network would
          run as a wallpaper into the feature grid; with it, the field reads as
          depth behind the hero and is gone before anything else begins.
        */}
        <radialGradient id="hero-node-fade" cx="50%" cy="18%" r="68%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="55%" stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="hero-node-mask">
          <rect width="1200" height="720" fill="url(#hero-node-fade)" />
        </mask>
      </defs>

      <g
        mask="url(#hero-node-mask)"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        {/* Sparse edges — fewer links than nodes, so the field never densifies
            into a mesh. Coordinates are hand-placed for an organic read. */}
        <g strokeWidth="1">
          <path d="M180 120 L290 95 L410 140 L520 110" />
          <path d="M290 95 L310 210 L410 140" />
          <path d="M520 110 L640 160 L760 120 L880 155" />
          <path d="M640 160 L620 280 L760 250" />
          <path d="M180 120 L160 250 L310 210" />
          <path d="M160 250 L240 360 L410 320" />
          <path d="M410 320 L520 280 L620 280" />
          <path d="M520 280 L640 160" />
          <path d="M760 250 L880 155 L980 240" />
          <path d="M880 155 L1020 180 L1080 300" />
          <path d="M240 360 L310 450 L480 420" />
          <path d="M410 320 L480 420 L620 390" />
          <path d="M620 280 L620 390 L760 360" />
          <path d="M760 250 L760 360 L900 340" />
          <path d="M900 340 L980 240 L1080 300" />
          <path d="M480 420 L560 520 L720 490" />
          <path d="M620 390 L720 490 L860 460" />
          <path d="M760 360 L860 460" />
          <path d="M140 420 L240 360" />
          <path d="M980 240 L1040 400" />
        </g>

        {/* Nodes sit on top of edges. Slight size variation keeps the field
            from reading as a stamped pattern. */}
        <g fill="currentColor" stroke="none">
          <circle cx="180" cy="120" r="2.2" />
          <circle cx="290" cy="95" r="2.6" />
          <circle cx="410" cy="140" r="2.2" />
          <circle cx="520" cy="110" r="2.4" />
          <circle cx="640" cy="160" r="2.8" />
          <circle cx="760" cy="120" r="2.2" />
          <circle cx="880" cy="155" r="2.6" />
          <circle cx="310" cy="210" r="2.4" />
          <circle cx="160" cy="250" r="2.2" />
          <circle cx="620" cy="280" r="2.6" />
          <circle cx="760" cy="250" r="2.4" />
          <circle cx="980" cy="240" r="2.2" />
          <circle cx="1020" cy="180" r="2" />
          <circle cx="240" cy="360" r="2.4" />
          <circle cx="410" cy="320" r="2.8" />
          <circle cx="520" cy="280" r="2.2" />
          <circle cx="900" cy="340" r="2.4" />
          <circle cx="1080" cy="300" r="2.2" />
          <circle cx="140" cy="420" r="2" />
          <circle cx="310" cy="450" r="2.4" />
          <circle cx="480" cy="420" r="2.6" />
          <circle cx="620" cy="390" r="2.4" />
          <circle cx="760" cy="360" r="2.2" />
          <circle cx="860" cy="460" r="2.4" />
          <circle cx="560" cy="520" r="2.2" />
          <circle cx="720" cy="490" r="2.6" />
          <circle cx="1040" cy="400" r="2" />
        </g>
      </g>
    </svg>
  );
}
