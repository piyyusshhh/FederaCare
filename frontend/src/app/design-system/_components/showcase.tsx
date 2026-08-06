import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

/**
 * Layout primitives shared by the design-system page.
 *
 * These live beside the route rather than in `@/components` because they
 * document the system rather than build the product. Promoting them would put
 * internal tooling into the shared component surface, where the next person
 * would reasonably assume they are meant for real screens.
 */

interface ShowcaseSectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function ShowcaseSection({
  id,
  title,
  description,
  children,
}: ShowcaseSectionProps) {
  return (
    <section
      id={id}
      /* Offsets the anchor target so a jumped-to heading is not hidden behind
         the sticky header. */
      className="scroll-mt-28 border-t border-border/80 pt-16 first:border-t-0 first:pt-0"
      aria-labelledby={`${id}-title`}
    >
      <header className="flex max-w-3xl flex-col gap-3">
        <p className="text-label tracking-[0.08em] text-muted-foreground uppercase">
          {id}
        </p>
        <h2 id={`${id}-title`} className="text-h2 tracking-[-0.02em]">
          {title}
        </h2>
        <p className="max-w-prose text-body text-pretty text-muted-foreground">
          {description}
        </p>
      </header>

      <div className="mt-10 flex flex-col gap-12">{children}</div>
    </section>
  );
}

interface SpecimenProps {
  title: string;
  /** One line on when to reach for this, not what it looks like. */
  note?: string;
  children: ReactNode;
  className?: string;
}

/** A labelled group of examples within a section. */
export function Specimen({ title, note, children, className }: SpecimenProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5 border-b border-border/60 pb-3">
        <h3 className="text-small font-semibold tracking-[-0.01em] text-foreground">
          {title}
        </h3>
        {note ? (
          <p className="max-w-prose text-caption leading-relaxed text-muted-foreground">
            {note}
          </p>
        ) : null}
      </div>

      <div className={cn('flex flex-wrap items-center gap-4', className)}>{children}</div>
    </div>
  );
}

/** Bordered surface for examples that need to sit on the card background. */
export function SpecimenSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'w-full rounded-xl bg-card p-6 shadow-low ring-1 ring-border sm:p-7',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A single cell in a state matrix — label above, example below.
 * Used to document default / hover / focus / disabled / loading / error.
 */
export function StateCell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex min-w-[8.5rem] flex-col gap-3 rounded-lg bg-muted/40 p-4 ring-1 ring-border/70',
        className,
      )}
    >
      <span className="text-caption font-medium tracking-[0.04em] text-muted-foreground uppercase">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

interface SwatchProps {
  /** Utility that paints the swatch, e.g. `bg-primary`. */
  className: string;
  /** The Tailwind class a developer would write. */
  token: string;
  /** When to use it. */
  usage: string;
}

export function Swatch({ className, token, usage }: SwatchProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <div
        className={cn(
          'h-16 w-full rounded-lg shadow-low ring-1 ring-border/80',
          className,
        )}
      />
      <div className="flex min-w-0 flex-col gap-0.5">
        <code className="truncate font-mono text-caption text-foreground">{token}</code>
        <span className="text-caption leading-snug text-muted-foreground">{usage}</span>
      </div>
    </div>
  );
}

/** Responsive grid for swatches and other equally sized specimens. */
export function SwatchGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {children}
    </div>
  );
}

/** Monospace annotation for the class or token behind an example. */
export function TokenLabel({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground ring-1 ring-border/60">
      {children}
    </code>
  );
}
