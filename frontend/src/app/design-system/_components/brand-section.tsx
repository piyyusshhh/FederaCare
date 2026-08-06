import { Logo, LogoMark } from '@/components/common/logo';

import { ShowcaseSection, Specimen, SpecimenSurface, TokenLabel } from './showcase';

const BRAND_PERSONALITY = [
  ['Intelligent', 'The system reasons. The interface should look like it thinks.'],
  [
    'Trustworthy',
    'Hospitals stake patient privacy on this. Nothing may look improvised.',
  ],
  ['Secure', 'Restraint reads as control. Decoration reads as a toy.'],
  ['Calm', 'Clinicians arrive under pressure. The product must not add to it.'],
] as const;

export function BrandSection() {
  return (
    <ShowcaseSection
      id="brand"
      title="Brand"
      description="Three hollow nodes arranged at 120°, each linked to a single solid core. That is federated learning as a silhouette: institutions that stay separate contribute to one shared model. The outer rings are hollow because the data never leaves them; the core is solid because that is where the intelligence aggregates. Not a monogram — a letterform asks to be decoded, and only a silhouette gets remembered. No cross, no stethoscope, no heartbeat line; those say clinic, and this is the infrastructure hospitals run on."
    >
      <Specimen
        title="Lockups"
        note="Horizontal is the default. Stacked is for narrow or centred contexts such as the sign-in screen."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-x-16 gap-y-10">
          <div className="flex flex-col items-start gap-3">
            <Logo size="lg" />
            <TokenLabel>{'<Logo size="lg" />'}</TokenLabel>
          </div>

          <div className="flex flex-col items-start gap-3">
            <Logo size="md" />
            <TokenLabel>{'<Logo />'}</TokenLabel>
          </div>

          <div className="flex flex-col items-start gap-3">
            <Logo size="sm" />
            <TokenLabel>{'<Logo size="sm" />'}</TokenLabel>
          </div>

          <div className="flex flex-col items-center gap-3">
            <Logo orientation="stacked" size="md" showTagline />
            <TokenLabel>{'orientation="stacked"'}</TokenLabel>
          </div>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Mark"
        note="Icon-only, for the favicon, the collapsed sidebar and anywhere the name already appears nearby."
      >
        <SpecimenSurface className="flex flex-wrap items-end gap-10">
          {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
            <div key={size} className="flex flex-col items-center gap-3">
              <LogoMark size={size} />
              <TokenLabel>{size}</TokenLabel>
            </div>
          ))}
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Monochrome"
        note="Everything renders in currentColor. Required on coloured fills, in print, and when the mark is knocked out of a solid block."
      >
        <div className="flex w-full flex-wrap gap-4">
          <div className="flex flex-1 basis-64 items-center justify-center rounded-lg bg-primary p-8 text-primary-foreground">
            <Logo variant="mono" />
          </div>
          <div className="flex flex-1 basis-64 items-center justify-center rounded-lg bg-foreground p-8 text-background">
            <Logo variant="mono" />
          </div>
          <div className="flex flex-1 basis-64 items-center justify-center rounded-lg bg-card p-8 text-foreground ring-1 ring-border">
            <Logo variant="mono" />
          </div>
        </div>
      </Specimen>

      <Specimen
        title="Personality"
        note="What every design decision in this system is measured against."
      >
        <dl className="grid w-full grid-cols-1 gap-grid sm:grid-cols-2">
          {BRAND_PERSONALITY.map(([trait, meaning]) => (
            <div key={trait} className="rounded-lg bg-card p-5 ring-1 ring-border">
              <dt className="text-h4">{trait}</dt>
              <dd className="mt-1 text-small text-muted-foreground">{meaning}</dd>
            </div>
          ))}
        </dl>
      </Specimen>
    </ShowcaseSection>
  );
}
