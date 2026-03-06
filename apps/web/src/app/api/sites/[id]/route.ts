import { NextRequest, NextResponse } from 'next/server';
import { db, sites, eq, and } from '@commentkit/db';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';

function embedSnippet(token: string) {
  return `<script src="https://cdn.commentkit.threestack.io/widget.js" data-site-key="${token}"></script>`;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const [site] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, params.id), eq(sites.workspaceId, workspace.id)))
    .limit(1);

  if (!site) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ site: { ...site, embedSnippet: embedSnippet(site.embedToken) } });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const [existing] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, params.id), eq(sites.workspaceId, workspace.id)))
    .limit(1);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const body = await req.json();
  const { name, domain, allowAnonymous, requireModeration, notifyEmail, accentColor } = body;

  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (name !== undefined) updates.name = name;
  if (domain !== undefined) updates.domain = domain;
  if (allowAnonymous !== undefined) updates.allowAnonymous = allowAnonymous;
  if (requireModeration !== undefined) updates.requireModeration = requireModeration;
  if (notifyEmail !== undefined) updates.notifyEmail = notifyEmail;
  if (accentColor !== undefined) updates.accentColor = accentColor;

  const [site] = await db
    .update(sites)
    .set(updates)
    .where(eq(sites.id, params.id))
    .returning();

  return NextResponse.json({ site: { ...site, embedSnippet: embedSnippet(site.embedToken) } });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const [existing] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, params.id), eq(sites.workspaceId, workspace.id)))
    .limit(1);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await db.delete(sites).where(eq(sites.id, params.id));
  return NextResponse.json({ success: true });
}
