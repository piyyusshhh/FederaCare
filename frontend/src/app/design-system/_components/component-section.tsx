import { ArrowRightIcon, PlusIcon, SettingsIcon, TrashIcon } from 'lucide-react';

import { StatusBadge } from '@/components/common/status-badge';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

import { ShowcaseSection, Specimen, SpecimenSurface, StateCell } from './showcase';

const BUTTON_VARIANTS = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
] as const;

const BUTTON_SIZES = ['xs', 'sm', 'default', 'lg'] as const;

const BADGE_VARIANTS = [
  'default',
  'secondary',
  'outline',
  'success',
  'warning',
  'info',
  'destructive',
  'accent',
] as const;

const STATUS_TONES = [
  ['neutral', 'Draft'],
  ['info', 'Queued'],
  ['success', 'Completed'],
  ['warning', 'Degraded'],
  ['critical', 'Failed'],
] as const;

export function ComponentSection() {
  return (
    <ShowcaseSection
      id="components"
      title="Controls"
      description="Base components built on shadcn/ui and Radix primitives, retuned to these tokens. Every control has a visible focus ring, a keyboard path and a disabled state that is announced rather than only dimmed."
    >
      <Specimen
        title="Button variants"
        note="One primary action per screen. Everything else steps down from there."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-3">
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant === 'default' ? 'Start training' : variant}
            </Button>
          ))}
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Button sizes"
        note="Default is 36px, matching the minimum comfortable tap target."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-3">
          {BUTTON_SIZES.map((size) => (
            <Button key={size} size={size}>
              {size}
            </Button>
          ))}

          <Button size="icon-sm" variant="outline" aria-label="Add hospital">
            <PlusIcon aria-hidden="true" />
          </Button>
          <Button size="icon" variant="outline" aria-label="Open settings">
            <SettingsIcon aria-hidden="true" />
          </Button>
          <Button size="icon-lg" variant="ghost" aria-label="Delete record">
            <TrashIcon aria-hidden="true" />
          </Button>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Button states"
        note="Hover and focus are interactive — tab into a control to see the offset ring. Loading keeps the label so width does not jump."
        className="block"
      >
        <SpecimenSurface className="flex flex-wrap gap-3">
          <StateCell label="Default">
            <Button>Start round</Button>
          </StateCell>
          <StateCell label="Hover">
            <Button className="bg-primary/90">Start round</Button>
          </StateCell>
          <StateCell label="Focus">
            <Button className="ring-2 ring-ring ring-offset-2 ring-offset-background">
              Start round
            </Button>
          </StateCell>
          <StateCell label="Loading">
            <Button loading>Aggregating</Button>
          </StateCell>
          <StateCell label="Disabled">
            <Button disabled>Unavailable</Button>
          </StateCell>
          <StateCell label="Destructive">
            <Button variant="destructive">Remove</Button>
          </StateCell>
          <StateCell label="Outline loading">
            <Button variant="outline" loading>
              Syncing
            </Button>
          </StateCell>
          <StateCell label="With icon">
            <Button variant="link">
              Documentation
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </StateCell>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Input states"
        note="Invalid state is driven by aria-invalid, so the visual treatment and the announcement can never disagree. Tab to see focus."
        className="block"
      >
        <SpecimenSurface className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StateCell label="Default" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-hospital">Hospital name</Label>
              <Input id="ds-hospital" placeholder="St. Mary's Regional" />
            </div>
          </StateCell>
          <StateCell label="Filled" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-rounds">Training rounds</Label>
              <Input id="ds-rounds" type="number" defaultValue={25} />
            </div>
          </StateCell>
          <StateCell label="Focus" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-focus">Contact</Label>
              <Input
                id="ds-focus"
                defaultValue="ops@hospital.org"
                className="border-ring ring-2 ring-ring ring-offset-2 ring-offset-background"
              />
            </div>
          </StateCell>
          <StateCell label="Error" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-email">Contact email</Label>
              <Input
                id="ds-email"
                type="email"
                defaultValue="not-an-email"
                aria-invalid
                aria-describedby="ds-email-error"
              />
              <p id="ds-email-error" className="text-caption text-destructive">
                Enter a valid email address.
              </p>
            </div>
          </StateCell>
          <StateCell label="Disabled" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-locked">Federation ID</Label>
              <Input id="ds-locked" defaultValue="fc-8842-aa" disabled />
              <p className="text-caption text-muted-foreground">
                Assigned at registration.
              </p>
            </div>
          </StateCell>
          <StateCell label="Read-only hint" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-region">Region</Label>
              <Input id="ds-region" defaultValue="Northeast" readOnly />
            </div>
          </StateCell>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Badge"
        note="Status variants use tinted fills. A table row can carry several at once without becoming a set of traffic lights."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-2.5">
          {BADGE_VARIANTS.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Status badge"
        note="Colour is never the only cue. The live variant pulses — reserved for something genuinely in progress."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-2.5">
          {STATUS_TONES.map(([tone, label]) => (
            <StatusBadge key={tone} tone={tone}>
              {label}
            </StatusBadge>
          ))}
          <StatusBadge tone="active" live>
            Training
          </StatusBadge>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Avatar"
        note="Initials fall back automatically when an image is unavailable."
      >
        <SpecimenSurface className="flex flex-wrap items-center gap-8">
          <Avatar size="sm">
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>SJ</AvatarFallback>
          </Avatar>

          <AvatarGroup>
            {['AR', 'MK', 'SJ'].map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+9</AvatarGroupCount>
          </AvatarGroup>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Loading · skeleton"
        note="A shimmer travelling in the reading direction. Match the dimensions of the content being replaced."
        className="block"
      >
        <SpecimenSurface className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <span className="text-caption font-medium tracking-[0.04em] text-muted-foreground uppercase">
              Profile row
            </span>
            <div className="flex items-center gap-4">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-64 max-w-full" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-caption font-medium tracking-[0.04em] text-muted-foreground uppercase">
              Panel block
            </span>
            <Skeleton className="h-28 w-full" />
          </div>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
