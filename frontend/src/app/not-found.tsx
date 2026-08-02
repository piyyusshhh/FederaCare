import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-svh w-full max-w-prose flex-col justify-center px-gutter-sm text-center"
    >
      <p className="text-overline text-muted-foreground uppercase">Error 404</p>
      <h1 className="mt-2 text-heading-lg">This page does not exist</h1>
      <p className="mt-3 text-body-md text-muted-foreground">
        The page may have been moved, or the link you followed may be out of date.
      </p>

      <div className="mt-8 flex justify-center">
        <Button asChild size="lg">
          <Link href={ROUTES.home}>Return home</Link>
        </Button>
      </div>
    </main>
  );
}
