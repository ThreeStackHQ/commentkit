import { NextRequest, NextResponse } from 'next/server';
import { db, sites, comments, eq, and } from '@commentkit/db';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';
import type { Comment } from '@commentkit/db';

async function verifyOwnership(
  commentId: string,
  workspaceId: string
): Promise<Comment | null> {
  const [comment] = await db
    .select()
    .from(comments)
    .where(eq(comments.id, commentId))
    .limit(1);
  if (!comment) return null;

  const [site] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, comment.siteId), eq(sites.workspaceId, workspaceId)))
    .limit(1);
  if (!site) return null;

  return comment;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace' }, { status: 400 });

  const comment = await verifyOwnership(params.id, workspace.id);
  if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });

  const { action } = await req.json();

  let updates: Partial<Comment & { updatedAt: Date }> = {};
  if (action === 'approve') {
    updates = { isApproved: true, isDeleted: false, updatedAt: new Date() };
  } else if (action === 'delete') {
    updates = { isDeleted: true, updatedAt: new Date() };
  } else if (action === 'flag_spam') {
    updates = { spam: true, isApproved: false, updatedAt: new Date() };
  } else if (action === 'restore') {
    updates = { spam: false, isDeleted: false, isApproved: true, updatedAt: new Date() };
  } else {
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }

  const [updated] = await db
    .update(comments)
    .set(updates)
    .where(eq(comments.id, params.id))
    .returning();

  return NextResponse.json({ comment: updated });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace' }, { status: 400 });

  const comment = await verifyOwnership(params.id, workspace.id);
  if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });

  await db.delete(comments).where(eq(comments.id, params.id));
  return NextResponse.json({ success: true });
}
