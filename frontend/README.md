# FederaCare — Frontend

Web client for the FederaCare federated healthcare intelligence platform.

This package contains the application foundation: architecture, design system,
provider tree, HTTP layer and development tooling. Product features are built
on top of it from Sprint 1.2 onwards.

---

## Requirements

- Node.js `>= 20.9.0`
- npm 10 or newer
- The FederaCare FastAPI backend running locally (see `../backend/README.md`)

## Getting started

```bash
cd frontend
npm install
cp .env.example .env.local   # then edit the values
npm run dev
```

The app is served at http://localhost:3000.

`npm install` also runs `prepare`, which installs the Git hooks. See
[Git hooks](#git-hooks) for how that interacts with the repository root.

## Scripts

| Script                 | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Development server with Turbopack and hot reload.          |
| `npm run build`        | Production build.                                          |
| `npm start`            | Serves the production build.                               |
| `npm run typecheck`    | `tsc --noEmit` across the project.                         |
| `npm run lint`         | ESLint. Warnings fail, so they cannot accumulate.          |
| `npm run lint:fix`     | ESLint with autofix.                                       |
| `npm run format`       | Formats every file with Prettier.                          |
| `npm run format:check` | Verifies formatting without writing. Use in CI.            |
| `npm run verify`       | Typecheck, lint and format check — the full pre-push gate. |

---

## Technology choices

Each dependency here earns its place; the reasoning matters more than the list.

| Concern         | Choice                   | Why                                                                                                                                                                   |
| --------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js 15 (App Router)  | Server Components keep data-fetching code off the client, which matters when the payload is clinical data. Nested layouts and streaming suit a dashboard.             |
| Language        | TypeScript (strict+)     | The compiler is the cheapest test suite available. See [Type safety](#type-safety).                                                                                   |
| Styling         | Tailwind CSS v4          | Utilities are colocated with markup and dead styles cannot accumulate. v4 is configured in CSS, so design tokens live with the stylesheet rather than in a JS config. |
| Components      | shadcn/ui (Radix)        | Source is vendored into the repo rather than installed, so components can be adapted without fighting a library. Radix supplies the accessibility behaviour.          |
| Server state    | TanStack Query           | Caching, deduplication, retries and invalidation are hard to get right by hand and are not business logic.                                                            |
| Client state    | Zustand                  | Selector-based subscriptions re-render only the components that read the changed field, unlike context.                                                               |
| HTTP            | Axios                    | Interceptors give one place to attach auth, tracing and error normalisation.                                                                                          |
| Forms           | React Hook Form + Zod    | Uncontrolled inputs avoid a re-render per keystroke; one Zod schema drives both validation and the inferred TypeScript type.                                          |
| Animation       | Framer Motion            | Declarative, interruptible transitions with first-class reduced-motion support.                                                                                       |
| Charts / tables | Recharts, TanStack Table | Recharts composes as React components; TanStack Table is headless, so it inherits the design system instead of imposing its own.                                      |
| Notifications   | Sonner                   | Accessible, theme-aware toasts with no configuration.                                                                                                                 |
| Theming         | next-themes              | Applies the stored theme before first paint, which is what prevents the white flash on load in dark mode.                                                             |

---

## Architecture

```text
src/
  app/                    Routes, layouts and error boundaries (App Router)
    (auth)/               Route group: unauthenticated screens
    (dashboard)/          Route group: authenticated product screens
  components/
    common/               Small cross-cutting components
    dashboard/            Dashboard-specific composites
    forms/                Reusable form controls and field wrappers
    layout/               Structural chrome: shells, headers, navigation
    charts/               Recharts wrappers bound to the design tokens
    tables/               TanStack Table building blocks
    feedback/             Empty, loading and error states
    ui/                   shadcn/ui primitives (vendored — see below)
  features/               Vertical domain slices — see src/features/README.md
    auth/ patients/ doctors/ hospitals/ appointments/ records/ notifications/
  services/               HTTP client and error normalisation
  hooks/                  Hooks shared by more than one feature
  store/                  Zustand stores (client state only)
  lib/                    Third-party library configuration
  providers/              React context providers and their composition
  config/                 Validated environment and product configuration
  constants/              Routes, storage keys and other fixed values
  types/                  Shared types, including the backend wire contract
  utils/                  Pure helpers with no framework dependency
  styles/                 Global stylesheet and design tokens
  assets/                 Static assets imported by components
```

### Why this shape

The split is between **shared infrastructure** (`components`, `services`,
`hooks`, `lib`, `utils`) and **domain code** (`features`). Anything specific to
patients lives in `features/patients`; anything three features would otherwise
copy is promoted into the shared layer.

`lib/` and `utils/` are frequently confused. `lib/` configures third-party
libraries — it is where `createQueryClient` and the font definitions live.
`utils/` holds pure functions with no dependency on the framework or on any
library, such as `cn`.

`services/` owns transport. Feature modules call it; it never calls them. The
auth token is supplied through a registered provider
(`setAuthTokenProvider`) rather than by importing the store, which keeps the
dependency arrow pointing one way and avoids an import cycle.

The boundaries above are enforced by ESLint, not merely documented — see
`no-restricted-imports` in `eslint.config.mjs`.

### Vendored UI components

`src/components/ui` is generated by the shadcn CLI:

```bash
npx shadcn@latest add dialog
```

Treat it as vendored code. Local restyling belongs in the design tokens, so
that re-running the CLI to pick up an upstream fix does not discard your
changes.

---

## Design system

Tokens live in `src/styles/` and follow a two-tier model.

**Tier 1 — primitives** (`styles/tokens/colors.css`) are the raw palette:
`--brand-600`, `--neutral-200`, `--positive-500`. They are theme-agnostic and
must never be referenced from a component.

**Tier 2 — semantic roles** (`styles/globals.css`) map primitives to meaning
per theme: `--primary`, `--muted-foreground`, `--border`, `--success`.
Components use only these. That indirection is what allows the entire product
to be re-themed by editing one block, and it is why a component never has to
know which theme is active.

| Token group | File                    | Exposed as                                                                            |
| ----------- | ----------------------- | ------------------------------------------------------------------------------------- |
| Colour      | `tokens/colors.css`     | `bg-primary`, `text-muted-foreground`, `bg-success-subtle`                            |
| Typography  | `tokens/typography.css` | `text-display-lg`, `text-heading-md`, `text-body-sm`, `text-caption`, `text-overline` |
| Spacing     | `tokens/spacing.css`    | `h-header`, `w-sidebar`, `px-gutter-lg`, `max-w-content`                              |
| Elevation   | `tokens/elevation.css`  | `shadow-xs` … `shadow-2xl`, defined per theme                                         |
| Radius      | `globals.css`           | `rounded-sm` … `rounded-4xl`, all derived from `--radius`                             |

Colours are authored in OKLCH. Unlike hex or HSL it is perceptually uniform:
lightness tracks how bright a colour actually looks, so contrast can be
reasoned about while choosing a token rather than audited afterwards.

Shadows are defined per theme rather than once. A soft tinted shadow that reads
as depth on white is invisible on a dark surface, where depth instead needs a
stronger cast plus a light top edge.

### Adding a token

1. Add the primitive to `tokens/colors.css` if the value is new.
2. Map it to a semantic role in both `:root` and `.dark` in `globals.css`.
3. Expose it to Tailwind in an `@theme inline` block so the utility responds to
   the active theme.

---

## Providers

`AppProviders` (`providers/app-providers.tsx`) composes the global tree:

```text
ThemeProvider          next-themes; outermost so the Toaster can read the theme
  QueryProvider        TanStack Query; devtools loaded lazily behind a flag
    MotionProvider     Framer Motion; LazyMotion + reduced-motion support
      {children}
      Toaster          Sonner
```

Only this subtree is a client component. `app/layout.tsx` stays a server
component, so pages and layouts can continue to render on the server.

The `QueryClient` is created inside `useState`, never at module scope. A
module-level client would be shared across concurrent requests on the server
and leak one user's cached data to another.

---

## Environment configuration

Variables are declared in `.env.example`, validated by a Zod schema in
`src/config/env.ts`, and read through the exported `env` object:

```ts
import { env } from '@/config/env';

const baseUrl = env.NEXT_PUBLIC_API_BASE_URL; // string, never undefined
```

Validation runs once at module load, so a missing or malformed variable fails
immediately with a message naming the offending key — rather than surfacing as
a blank screen after deployment.

Every variable is `NEXT_PUBLIC_`, meaning Next.js inlines it into the browser
bundle. **Never put a secret in this file.** Server-only configuration needs a
separate, server-only module.

---

## Type safety

`strict` is the starting point, not the goal. The additional flags in
`tsconfig.json` each close a gap it deliberately leaves open:

- **`noUncheckedIndexedAccess`** — `items[0]` is typed `T | undefined`. Most
  "cannot read property of undefined" crashes are exactly this.
- **`exactOptionalPropertyTypes`** — distinguishes an absent property from one
  explicitly set to `undefined`.
- **`useUnknownInCatchVariables`** — a caught error is `unknown`, forcing it
  through `toApiError` before use.
- **`noImplicitReturns`, `noFallthroughCasesInSwitch`** — catch the branch
  someone forgot to finish.

`any` is an ESLint error. Genuinely unknown values are typed `unknown` and
narrowed.

---

## Data layer

All requests go through `src/services/http-client.ts`, which attaches the
bearer token, adds an `X-Request-Id` for correlation with backend logs, and
normalises every failure into an `ApiError`:

```ts
import { request } from '@/services';

const patients = await request<Patient[]>({ url: '/patients', method: 'GET' });
```

`request` unwraps the backend's `{ success, message, data }` envelope and
returns `data`, so no call site repeats `response.data.data`.

`ApiError` exposes a stable `kind` (`network`, `timeout`, `unauthorized`,
`validation`, `server`, …) rather than a raw status code. Components branch on
the kind, which does not change when the backend legitimately moves an error
from 400 to 422. Validation failures also arrive as `fieldErrors`, keyed by
field name and ready to hand to React Hook Form.

Failed queries and mutations raise a toast automatically. A screen that renders
the failure inline can opt out with `meta: { suppressGlobalError: true }`.

---

## Accessibility

Accessible defaults are built into the foundation so features inherit them:

- A skip link is the first focusable element on every page (WCAG 2.4.1).
- Focus rings are never removed; `:focus-visible` shows them for keyboard use
  and hides them for pointer clicks.
- `prefers-reduced-motion` is honoured in CSS and by Framer Motion's
  `reducedMotion="user"`.
- `color-scheme` is set per theme so native scrollbars, form controls and
  autofill match.
- Pinch-zoom is not capped (WCAG 1.4.4).
- Colour tokens are chosen for contrast at the point of definition.

---

## Tooling

**ESLint** covers correctness and architecture: Next.js core web vitals,
TanStack Query rules, import sorting, and the module boundaries described
above. Warnings fail the build, because a warning nobody fixes is just a
slower error.

**Prettier** owns formatting exclusively; `eslint-config-prettier` disables
every ESLint rule that would disagree. The Tailwind plugin sorts class names
into canonical order, which makes duplicate and conflicting utilities visible
in review.

### Git hooks

The repository root holds Git's metadata, but this package holds the tooling,
so `prepare` installs Husky from the root and points `core.hooksPath` at
`frontend/.husky`. The `pre-commit` hook changes into `frontend/` before
running `lint-staged`, so a backend-only commit finds nothing staged and exits
immediately.

If the backend later needs its own hooks, they must be added to the same
`frontend/.husky` directory or moved to a shared root directory — Git supports
only one `core.hooksPath` per repository.

---

## Performance notes

A production build currently ships roughly **263 kB** of shared JavaScript.
Treat that as the budget and check it when adding a dependency.

Two decisions keep it from growing silently:

- Framer Motion's animation features are loaded through a dynamic import, so
  the engine is fetched after hydration rather than sitting in the initial
  chunk.
- The TanStack Query devtools are behind `NEXT_PUBLIC_ENABLE_QUERY_DEVTOOLS`
  and dynamically imported, so they never reach production users.

---

## Known follow-ups

- **Content-Security-Policy.** `next.config.ts` sets the standard security
  headers but no CSP. Doing it properly needs per-request nonces from
  middleware; a static policy would either break Next.js inline scripts or be
  too permissive to help.
- **Error reporting.** `app/error.tsx` and `app/global-error.tsx` log to the
  console where a Sentry client should go.
- **Testing.** No test runner is configured yet. Vitest plus React Testing
  Library, with Playwright for end-to-end coverage, is the intended setup.
- **Next.js 16.** This project pins Next 15 as specified. Version 16 is
  current, and the three advisories reported by `npm audit` are transitive
  dependencies of Next 15 (`postcss`, `sharp`) that only a major upgrade
  clears.
