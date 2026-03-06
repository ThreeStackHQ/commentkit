import { NextRequest, NextResponse } from 'next/server';
import { db, sites, comments, eq, and, or, desc, count, like } from '@commentkit/db';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace' }, { status: 400 });

  const { searchParams } = new URL(req.url);
  const siteId = searchParams.get('siteId');
  const status = searchParams.get('status') ?? 'all';
  const q = searchParams.get('q') ?? '';
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const perPage = 20;

  // Verify site ownership if filtering by siteId
  if (siteId) {
    const [site] = await db
      .select()
      .from(sites)
      .where(and(eq(sites.id, siteId), eq(sites.workspaceId, workspace.id)))
      .limit(1);
    if (!site) return NextResponse.json({ error: 'Site not found' }, { status: 404 });
  }

  // Get all workspace site IDs
  const workspaceSites = await db
    .select({ id: sites.id })
    .from(sites)
    .where(eq(sites.workspaceId, workspace.id));
  const siteIds = siteId ? [siteId] : workspaceSites.map((s) => s.id);

  if (siteIds.length === 0) {
    return NextResponse.json({ comments: [], total: 0, page, perPage });
  }

  // Build WHERE conditions
  const siteCondition = or(...siteIds.map((id) => eq(comments.siteId, id)));
  const conditions: ReturnType<typeof eq>[] = [];

  if (status === 'pending') {
    conditions.push(
      eq(comments.isApproved, false),
      eq(comments.spam, false),
      eq(comments.isDeleted, false)
    );
  } else if (status === 'approved') {
    conditions.push(eq(comments.isApproved, true), eq(comments.isDeleted, false));
  } else if (status === 'spam') {
    conditions.push(eq(comments.spam, true));
  } else {
    // 'all' — exclude hard-deleted
    conditions.push(eq(comments.isDeleted, false));
  }

  if (q) {
    conditions.push(
      or(
        like(comments.content, `%${q}%`),
        like(comments.authorName, `%${q}%`),
        like(comments.authorEmail, `%${q}%`)
      ) as ReturnType<typeof eq>
    );
  }

  const whereClause = and(siteCondition, ...conditions);

  const [{ value: total }] = await db
    .select({ value: count() })
    .from(comments)
    .where(whereClause);

  const commentList = await db
    .select()
    .from(comments)
    .where(whereClause)
    .orderBy(desc(comments.createdAt))
    .limit(perPage)
    .offset((page - 1) * perPage);

  return NextResponse.json({ comments: commentList, total: Number(total), page, perPage });
}
