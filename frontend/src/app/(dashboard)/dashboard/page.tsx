'use client';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore, useCurrentUser, useLogout } from '@/features/auth';

/**
 * Minimal authenticated landing surface.
 *
 * Full dashboard chrome arrives in a later sprint — this page exists so the
 * auth redirect target is real and session / logout can be verified end-to-end.
 */
export default function DashboardPage() {
  const logout = useLogout();
  const storedUser = useAuthStore((state) => state.user);
  const { data: user, isLoading } = useCurrentUser();
  const profile = user ?? storedUser;

  return (
    <div className="flex flex-col gap-8 py-8">
      <header className="flex flex-col gap-2">
        <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
          Workspace
        </p>
        <h1 className="text-h2 tracking-[-0.03em]">Welcome to FederaCare</h1>
        <p className="max-w-xl text-body text-muted-foreground">
          Your session is active. Dashboard modules arrive in the next sprint.
        </p>
      </header>

      <section className="flex max-w-lg flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-low">
        <h2 className="text-h4">Signed-in identity</h2>
        {isLoading && !profile ? (
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        ) : profile ? (
          <dl className="grid gap-3 text-small">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-medium">{profile.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Role</dt>
              <dd className="font-medium capitalize">{profile.role}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">User ID</dt>
              <dd className="font-medium">{profile.id}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-small text-muted-foreground">
            Session restored from a secure token. Profile details will appear when the API
            is reachable.
          </p>
        )}

        <Button variant="outline" className="mt-2 w-fit" onClick={logout}>
          Sign out
        </Button>
      </section>
    </div>
  );
}
