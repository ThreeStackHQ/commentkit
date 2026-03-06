import { db, workspaces, subscriptions, sites, eq, and, count } from '@commentkit/db';

export async function getUserTier(userId: string): Promise<'free' | 'pro'> {
  const [workspace] = await db
    .select()
    .from(workspaces)
    .where(eq(workspaces.ownerId, userId))
    .limit(1);

  if (!workspace) return 'free';
  if (workspace.plan === 'pro') return 'pro';

  // Check for active subscription
  const [sub] = await db
    .select()
    .from(subscriptions)
    .where(
      and(eq(subscriptions.workspaceId, workspace.id), eq(subscriptions.status, 'active'))
    )
    .limit(1);

  return sub ? 'pro' : 'free';
}

export async function canAddSite(userId: string): Promise<boolean> {
  const tier = await getUserTier(userId);
  if (tier === 'pro') return true;

  const [workspace] = await db
    .select()
    .from(workspaces)
    .where(eq(workspaces.ownerId, userId))
    .limit(1);
  if (!workspace) return true;

  const [{ value: siteCount }] = await db
    .select({ value: count() })
    .from(sites)
    .where(eq(sites.workspaceId, workspace.id));

  return Number(siteCount) < 1;
}
