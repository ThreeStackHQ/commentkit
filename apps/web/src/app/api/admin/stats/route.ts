import { NextRequest, NextResponse } from 'next/server';
import { db, sites, comments, eq, and, sql, count, or } from '@commentkit/db';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';

export async function GET(_req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace' }, { status: 400 });

  const workspaceSites = await db
    .select({ id: sites.id })
    .from(sites)
    .where(eq(sites.workspaceId, workspace.id));

  if (workspaceSites.length === 0) {
    return NextResponse.json({ total: 0, pendingCount: 0, approvedThisWeek: 0, spamCaught: 0 });
  }

  const siteIds = workspaceSites.map((s) => s.id);
  const siteFilter = or(...siteIds.map((id) => eq(comments.siteId, id)));

  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [totalRes] = await db
    .select({ value: count() })
    .from(comments)
    .where(and(siteFilter, eq(comments.isDeleted, false)));

  const [pendingRes] = await db
    .select({ value: count() })
    .from(comments)
    .where(
      and(
        siteFilter,
        eq(comments.isApproved, false),
        eq(comments.spam, false),
        eq(comments.isDeleted, false)
      )
    );

  const [weekRes] = await db
    .select({ value: count() })
    .from(comments)
    .where(
      and(
        siteFilter,
        eq(comments.isApproved, true),
        eq(comments.isDeleted, false),
        sql`${comments.createdAt} >= ${oneWeekAgo}`
      )
    );

  const [spamRes] = await db
    .select({ value: count() })
    .from(comments)
    .where(and(siteFilter, eq(comments.spam, true)));

  return NextResponse.json({
    total: Number(totalRes.value),
    pendingCount: Number(pendingRes.value),
    approvedThisWeek: Number(weekRes.value),
    spamCaught: Number(spamRes.value),
  });
}
