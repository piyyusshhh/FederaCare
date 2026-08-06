import { ShowcaseSection, Specimen, SpecimenSurface } from './showcase';

const SCALE = [
  [
    'text-display',
    'Display',
    'Marketing headlines and full-page empty states. Fluid 40–64px.',
  ],
  ['text-h1', 'Heading 1', 'One per page — the page title.'],
  ['text-h2', 'Heading 2', 'Major section headings.'],
  ['text-h3', 'Heading 3', 'Subsections and card group titles.'],
  ['text-h4', 'Heading 4', 'Card titles, dialog titles.'],
  ['text-body-lg', 'Body large', 'Introductory paragraphs and empty-state copy.'],
  ['text-body', 'Body', 'The default. Applied to the document body.'],
  ['text-small', 'Small', 'Dense UI: table cells, descriptions, form hints.'],
  ['text-caption', 'Caption', 'Metadata, timestamps, footnotes.'],
  ['text-label', 'Label', 'Form labels and section eyebrows. Set in uppercase.'],
] as const;

const SPECIMEN_TEXT = 'Federated model training across 12 hospitals';

export function TypographySection() {
  return (
    <ShowcaseSection
      id="typography"
      title="Typography"
      description="Geist, self-hosted at build time. Ten named steps, each bundling size, line height, tracking and weight — so a heading is identical wherever it appears and a screen can be built without making a single typographic decision. Tracking tightens as size grows, because large text at default spacing reads as loose; line height loosens as size shrinks, because body copy needs room to be read across a paragraph."
    >
      <Specimen title="Scale" className="block">
        <SpecimenSurface className="flex flex-col divide-y divide-border/80 px-0 py-0 sm:px-0">
          {SCALE.map(([className, name, usage]) => (
            <div
              key={className}
              className="flex flex-col gap-3 px-6 py-6 first:pt-6 last:pb-6 sm:px-7 lg:flex-row lg:items-baseline lg:gap-8"
            >
              <div className="flex shrink-0 flex-col gap-0.5 lg:w-56">
                <code className="font-mono text-caption text-foreground">
                  {className}
                </code>
                <span className="text-caption text-muted-foreground">{usage}</span>
              </div>

              {/* Deliberately allowed to wrap rather than truncate: how a step
                  behaves across two lines is part of what is being specified. */}
              <p
                className={
                  className === 'text-label'
                    ? 'min-w-0 flex-1 text-label uppercase'
                    : `min-w-0 flex-1 ${className}`
                }
              >
                {name === 'Label' ? 'Section label' : SPECIMEN_TEXT}
              </p>
            </div>
          ))}
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Numerals"
        note="Metrics use tabular figures so digits stay column-aligned and a value does not jitter horizontally as it updates."
        className="block"
      >
        <SpecimenSurface className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <span className="text-label text-muted-foreground uppercase">
              Proportional
            </span>
            <span className="text-h2">94.21% · 1,038 · 11:47</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-label text-muted-foreground uppercase">
              Tabular — tabular-nums
            </span>
            <span className="text-h2 tabular-nums">94.21% · 1,038 · 11:47</span>
          </div>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Reading measure"
        note="Body copy is capped at max-w-prose. A line longer than roughly 75 characters loses the reader on the return sweep to the next line."
        className="block"
      >
        <SpecimenSurface>
          <p className="max-w-prose text-body text-muted-foreground">
            Each participating hospital trains a local model on data that never leaves its
            network. Only the resulting parameters are transmitted, aggregated into a
            global model, and returned. Nothing in the exchange can be traced back to an
            individual patient record.
          </p>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
