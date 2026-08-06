'use client';

import {
  AlertCircleIcon,
  CheckCircle2Icon,
  InfoIcon,
  MoreHorizontalIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { toast } from 'sonner';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

import { ShowcaseSection, Specimen, SpecimenSurface } from './showcase';

export function OverlaySection() {
  return (
    <ShowcaseSection
      id="overlays"
      title="Overlays"
      description="Dialogs, drawers, menus and toasts. Every floating surface uses the same elevation, ring and radius so a menu never looks like it came from a different product than a dialog."
    >
      <Specimen title="Alert" className="block">
        <div className="grid w-full gap-grid">
          <Alert>
            <InfoIcon aria-hidden="true" />
            <AlertTitle>Federation idle</AlertTitle>
            <AlertDescription>
              No training round is scheduled in the next 24 hours.
            </AlertDescription>
          </Alert>
          <Alert variant="info">
            <InfoIcon aria-hidden="true" />
            <AlertTitle>Sync available</AlertTitle>
            <AlertDescription>
              Three hospitals have new local updates ready to aggregate.
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <CheckCircle2Icon aria-hidden="true" />
            <AlertTitle>Round 25 complete</AlertTitle>
            <AlertDescription>Global accuracy improved by 1.8 points.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlertIcon aria-hidden="true" />
            <AlertTitle>Dropout elevated</AlertTitle>
            <AlertDescription>
              Two participants missed the last aggregation window.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircleIcon aria-hidden="true" />
            <AlertTitle>Aggregation failed</AlertTitle>
            <AlertDescription>
              Parameter checksum mismatch from Lakeside Institute.
            </AlertDescription>
          </Alert>
        </div>
      </Specimen>

      <Specimen title="Dialog, drawer, menu, popover, tooltip">
        <SpecimenSurface className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Start training round</DialogTitle>
                <DialogDescription>
                  All twelve hospitals will train locally. Only parameters are exchanged.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button>Start round</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Hospital details</DrawerTitle>
                <DrawerDescription>
                  Side panels for dense detail that should not cover the whole page.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button variant="outline">Close</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <MoreHorizontalIcon aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View details</DropdownMenuItem>
              <DropdownMenuItem>Export parameters</DropdownMenuItem>
              <DropdownMenuItem variant="destructive">Remove hospital</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Open popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-72">
              <p className="text-h4">Aggregation window</p>
              <p className="mt-1 text-small text-muted-foreground">
                Participants must submit updates within 45 minutes of the round start.
              </p>
            </PopoverContent>
          </Popover>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm">
                Hover for tip
              </Button>
            </TooltipTrigger>
            <TooltipContent>Parameters never include patient identifiers.</TooltipContent>
          </Tooltip>
        </SpecimenSurface>
      </Specimen>

      <Specimen title="Toast" note="Sonner, themed. Prefer short, actionable copy.">
        <SpecimenSurface className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('Round 25 queued')}
          >
            Success toast
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.error('Aggregation failed')}
          >
            Error toast
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.message('Syncing three hospitals…')}
          >
            Neutral toast
          </Button>
        </SpecimenSurface>
      </Specimen>

      <Specimen title="Tabs" className="block">
        <SpecimenSurface>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
              <TabsTrigger value="rounds">Rounds</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="text-small text-muted-foreground">
              Global model accuracy is 94.2% after 25 rounds across 12 hospitals.
            </TabsContent>
            <TabsContent value="hospitals" className="text-small text-muted-foreground">
              Twelve institutions are currently contributing parameters.
            </TabsContent>
            <TabsContent value="rounds" className="text-small text-muted-foreground">
              Round 26 is scheduled for tomorrow at 09:00 UTC.
            </TabsContent>
          </Tabs>
        </SpecimenSurface>
      </Specimen>

      <Specimen title="Accordion" className="block">
        <SpecimenSurface>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="privacy">
              <AccordionTrigger>How is patient data protected?</AccordionTrigger>
              <AccordionContent>
                Records never leave the hospital network. Only model parameters are
                transmitted, and those cannot be traced to an individual.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="join">
              <AccordionTrigger>How does a hospital join?</AccordionTrigger>
              <AccordionContent>
                An administrator receives an invite, installs the local agent, and
                completes a charter acceptance before the first training round.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SpecimenSurface>
      </Specimen>
    </ShowcaseSection>
  );
}
