'use client';

import { useState } from 'react';

import { PasswordInput } from '@/components/forms/password-input';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { SearchInput } from '@/components/ui/search-input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

import { ShowcaseSection, Specimen, SpecimenSurface, StateCell } from './showcase';

export function FormSection() {
  const [search, setSearch] = useState('St. Mary');
  const [notifications, setNotifications] = useState(true);

  return (
    <ShowcaseSection
      id="forms"
      title="Forms"
      description="Inputs, selects and toggles share one height, one focus ring and one invalid treatment. A form assembled from these will look intentional without per-field styling."
    >
      <Specimen
        title="Text inputs"
        note="16px on small screens so iOS does not zoom on focus; 14px from md up."
        className="block"
      >
        <SpecimenSurface className="grid gap-form sm:grid-cols-2">
          <div className="flex flex-col gap-component">
            <Label htmlFor="ds-name">Hospital name</Label>
            <Input id="ds-name" placeholder="St. Mary's Regional" type="text" />
          </div>
          <div className="flex flex-col gap-component">
            <Label htmlFor="ds-email">Email</Label>
            <Input id="ds-email" type="email" placeholder="admin@hospital.org" />
          </div>
          <div className="flex flex-col gap-component">
            <Label htmlFor="ds-rounds">Training rounds</Label>
            <Input id="ds-rounds" type="number" defaultValue={25} min={1} />
          </div>
          <div className="flex flex-col gap-component">
            <Label htmlFor="ds-password">Password</Label>
            <PasswordInput id="ds-password" placeholder="••••••••" />
          </div>
          <div className="flex flex-col gap-component sm:col-span-2">
            <Label htmlFor="ds-search">Search</Label>
            <SearchInput
              id="ds-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onClear={() => setSearch('')}
              placeholder="Search hospitals…"
            />
          </div>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Select & textarea states"
        note="Same height and focus ring as text inputs. Disabled and invalid follow the shared aria-invalid contract."
        className="block"
      >
        <SpecimenSurface className="grid gap-4 sm:grid-cols-2">
          <StateCell label="Select · default" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-strategy">Aggregation strategy</Label>
              <Select defaultValue="fedavg">
                <SelectTrigger id="ds-strategy" className="w-full">
                  <SelectValue placeholder="Choose strategy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fedavg">FedAvg</SelectItem>
                  <SelectItem value="fedprox">FedProx</SelectItem>
                  <SelectItem value="scaffold">Scaffold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </StateCell>
          <StateCell label="Select · disabled" className="min-w-0">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-strategy-off">Locked strategy</Label>
              <Select defaultValue="fedavg" disabled>
                <SelectTrigger id="ds-strategy-off" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fedavg">FedAvg</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </StateCell>
          <StateCell label="Textarea · default" className="min-w-0 sm:col-span-2">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-notes-ok">Notes</Label>
              <Textarea
                id="ds-notes-ok"
                placeholder="Aggregation notes for this round…"
                rows={3}
              />
            </div>
          </StateCell>
          <StateCell label="Textarea · error" className="min-w-0 sm:col-span-2">
            <div className="flex w-full flex-col gap-component">
              <Label htmlFor="ds-notes-err">Required notes</Label>
              <Textarea
                id="ds-notes-err"
                aria-invalid
                aria-describedby="ds-notes-err-msg"
                defaultValue="x"
                rows={2}
              />
              <p id="ds-notes-err-msg" className="text-caption text-destructive">
                Add at least 20 characters of context.
              </p>
            </div>
          </StateCell>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Checkbox, switch, radio"
        note="Invalid state is driven by aria-invalid so the visual and the announcement stay in sync."
        className="block"
      >
        <SpecimenSurface className="grid gap-8 sm:grid-cols-3">
          <div className="flex flex-col gap-3">
            <p className="text-label text-muted-foreground uppercase">Checkbox</p>
            <label className="flex items-center gap-component text-small">
              <Checkbox id="ds-terms" defaultChecked />
              Accept federation charter
            </label>
            <label className="flex items-center gap-component text-small">
              <Checkbox id="ds-audit" />
              Enable audit logging
            </label>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-label text-muted-foreground uppercase">Switch</p>
            <label className="flex items-center justify-between gap-4 text-small">
              Round notifications
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
                aria-label="Round notifications"
              />
            </label>
            <label className="flex items-center justify-between gap-4 text-small">
              Auto-aggregate
              <Switch aria-label="Auto-aggregate" />
            </label>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-label text-muted-foreground uppercase">Radio</p>
            <RadioGroup defaultValue="private" className="gap-3">
              <label className="flex items-center gap-component text-small">
                <RadioGroupItem value="private" id="ds-private" />
                Private federation
              </label>
              <label className="flex items-center gap-component text-small">
                <RadioGroupItem value="consortium" id="ds-consortium" />
                Consortium
              </label>
            </RadioGroup>
          </div>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
