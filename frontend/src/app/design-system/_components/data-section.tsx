'use client';

import { ActivityIcon, Building2Icon, DatabaseIcon, UsersIcon } from 'lucide-react';

import { StatusBadge } from '@/components/common/status-badge';
import { MetricCard } from '@/components/dashboard/metric-card';
import { StatCard } from '@/components/dashboard/stat-card';
import { EmptyState } from '@/components/feedback/empty-state';
import { LoadingState } from '@/components/feedback/loading-state';
import { SectionHeader } from '@/components/layout/section-header';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { ShowcaseSection, Specimen, SpecimenSurface } from './showcase';

const HOSPITALS = [
  {
    name: "St. Mary's Regional",
    region: 'Northeast',
    status: 'success' as const,
    label: 'Active',
    rounds: 25,
  },
  {
    name: 'Northfield General',
    region: 'Midwest',
    status: 'active' as const,
    label: 'Training',
    rounds: 24,
    live: true,
  },
  {
    name: 'Lakeside Institute',
    region: 'West',
    status: 'warning' as const,
    label: 'Degraded',
    rounds: 22,
  },
];

export function DataSection() {
  return (
    <ShowcaseSection
      id="data"
      title="Data display"
      description="Tables, pagination, breadcrumbs and empty/loading states. These are the surfaces every dashboard screen will lean on — keep them calm and consistent."
    >
      <Specimen title="Breadcrumb" className="block">
        <SpecimenSurface>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/design-system">Design System</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#data">Data</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Hospitals</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Table"
        note="Header sits on muted fill; rows hover quietly. Status badges stay tinted so a dense table does not turn into traffic lights."
        className="block"
      >
        <SpecimenSurface className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hospital</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Rounds</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {HOSPITALS.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="text-muted-foreground">{row.region}</TableCell>
                    <TableCell>
                      <StatusBadge tone={row.status} live={row.live === true}>
                        {row.label}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {row.rounds}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </SpecimenSurface>
      </Specimen>

      <Specimen title="Pagination">
        <SpecimenSurface>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Metric & stat cards"
        note="MetricCard carries trend and sentiment. StatCard is the compact form without delta."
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
          <StatCard
            label="Records indexed"
            value="1.2M"
            hint="Across the federation"
            icon={DatabaseIcon}
          />
          <StatCard label="Pending invites" value="3" icon={Building2Icon} />
        </div>
      </Specimen>

      <Specimen title="Section header" className="block">
        <SpecimenSurface>
          <SectionHeader
            eyebrow="Federation"
            title="Participating hospitals"
            description="Institutions contributing to the current global model."
            actions={
              <>
                <Button variant="outline" size="sm">
                  Export
                </Button>
                <Button size="sm">Invite</Button>
              </>
            }
          />
        </SpecimenSurface>
      </Specimen>

      <Specimen
        title="Empty & loading states"
        note="Empty states offer a way out. Loading states announce progress without inventing a fake layout."
        className="block"
      >
        <div className="grid w-full gap-4 lg:grid-cols-2">
          <Card className="justify-center shadow-low">
            <EmptyState
              icon={DatabaseIcon}
              title="No training rounds yet"
              description="Rounds appear once at least two hospitals have joined."
              action={<Button size="sm">Invite a hospital</Button>}
            />
          </Card>
          <Card className="justify-center shadow-low">
            <LoadingState
              title="Aggregating parameters"
              description="This usually takes under a minute."
            />
          </Card>
          <Card className="justify-center shadow-low lg:col-span-2">
            <LoadingState variant="page" title="Preparing federation view" />
          </Card>
        </div>
      </Specimen>

      <Specimen
        title="Skeleton"
        note="Match the dimensions of the content being replaced."
        className="block"
      >
        <SpecimenSurface className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-64" />
            </div>
          </div>
          <Skeleton className="h-24 w-full" />
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
