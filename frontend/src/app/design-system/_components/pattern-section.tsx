import {
  ActivityIcon,
  DatabaseIcon,
  PlusIcon,
  ShieldCheckIcon,
  UsersIcon,
} from 'lucide-react';

import { MetricCard } from '@/components/dashboard/metric-card';
import { EmptyState } from '@/components/feedback/empty-state';
import { SectionHeader } from '@/components/layout/section-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { ShowcaseSection, Specimen, SpecimenSurface } from './showcase';

export function PatternSection() {
  return (
    <ShowcaseSection
      id="patterns"
      title="Patterns"
      description="Composites assembled from the base controls. These exist so the relationship between a title, its description and its actions is decided once — rebuilt per screen, those relationships drift a few pixels each time until the product stops feeling like one thing."
    >
      <Specimen title="Section header" className="block">
        <SpecimenSurface className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Federation"
            title="Participating hospitals"
            description="Institutions contributing to the current global model. Each trains locally; only parameters are exchanged."
            actions={
              <>
                <Button variant="outline" size="sm">
                  Export
                </Button>
                <Button size="sm">
                  <PlusIcon aria-hidden="true" />
                  Add hospital
                </Button>
              </>
            }
          />

          <SectionHeader
            title="Recent activity"
            description="Events across the federation in the last 24 hours."
          />
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Metric card"
        note="The number is the largest thing on the card and set in tabular figures. Whether a rise is good news depends on what is being measured, so the caller declares the sentiment rather than the component inferring it from direction."
        className="block"
      >
        <div className="grid w-full gap-grid sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Global accuracy"
            value="94.2"
            unit="%"
            icon={ActivityIcon}
            delta="+1.8 pts"
            trend="up"
            sentiment="positive"
            comparisonLabel="vs. round 24"
          />
          <MetricCard
            label="Active hospitals"
            value="12"
            icon={UsersIcon}
            delta="+2"
            trend="up"
            sentiment="positive"
            comparisonLabel="this week"
          />
          <MetricCard
            label="Dropout rate"
            value="3.4"
            unit="%"
            icon={ShieldCheckIcon}
            delta="+0.9 pts"
            trend="up"
            sentiment="negative"
            comparisonLabel="vs. round 24"
          />
          <MetricCard label="Records indexed" value="—" icon={DatabaseIcon} loading />
        </div>
      </Specimen>

      <Specimen title="Card" className="block">
        <div className="grid w-full gap-grid lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Aggregation strategy</CardTitle>
              <CardDescription>
                Determines how local parameters are combined into the global model.
              </CardDescription>
              <CardAction>
                <Button variant="ghost" size="icon-sm" aria-label="Strategy options">
                  <PlusIcon aria-hidden="true" />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              FedAvg weights each hospital&apos;s update by its local dataset size, so a
              site with more records has proportionally more influence on the result.
            </CardContent>
            <CardFooter className="justify-end gap-component">
              <Button variant="ghost" size="sm">
                Cancel
              </Button>
              <Button size="sm">Apply</Button>
            </CardFooter>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Compact card</CardTitle>
              <CardDescription>
                The sm size drops padding to 16px for sidebars and dense grids.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Padding flows from a single card spacing token, so every slot indents to the
              same edge and the density of the whole product is one value away.
            </CardContent>
          </Card>
        </div>
      </Specimen>

      <Specimen
        title="Empty state"
        note="Name what would be here, explain why it is not, and offer the action that fills it. An empty screen is often a user's first impression of a feature."
        className="block"
      >
        <div className="grid w-full gap-grid lg:grid-cols-2">
          <Card className="justify-center">
            <EmptyState
              icon={DatabaseIcon}
              title="No training rounds yet"
              description="Rounds appear here once at least two hospitals have joined the federation."
              action={
                <Button size="sm">
                  <PlusIcon aria-hidden="true" />
                  Invite a hospital
                </Button>
              }
            />
          </Card>

          <Card className="justify-center">
            <EmptyState
              icon={ShieldCheckIcon}
              title="All checks passed"
              description="No privacy violations were detected in the last aggregation cycle."
            />
          </Card>
        </div>
      </Specimen>
    </ShowcaseSection>
  );
}
