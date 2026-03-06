import { NextRequest, NextResponse } from 'next/server';
import { db, sites, eq, count } from '@commentkit/db';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';
import { nanoid } from 'nanoid';

function embedSnippet(token: string) {
  return `<script src="https://cdn.commentkit.threestack.io/widget.js" data-site-key="${token}"></script>`;
}

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ sites: [] });

  const siteList = await db.select().from(sites).where(eq(sites.workspaceId, workspace.id));
  return NextResponse.json({
    sites: siteList.map((s) => ({ ...s, embedSnippet: embedSnippet(s.embedToken) })),
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace found' }, { status: 400 });

  // Free tier: max 1 site
  if (workspace.plan === 'free') {
    const [{ value: siteCount }] = await db
      .select({ value: count() })
      .from(sites)
      .where(eq(sites.workspaceId, workspace.id));
    if (Number(siteCount) >= 1) {
      return NextResponse.json(
        { error: 'Free tier limit reached', upgradeUrl: '/billing' },
        { status: 402 }
      );
    }
  }

  const body = await req.json();
  const {
    name,
    domain,
    allowAnonymous = true,
    requireModeration = false,
    notifyEmail,
    accentColor = '#7c3aed',
  } = body;

  if (!name || !domain) {
    return NextResponse.json({ error: 'name and domain are required' }, { status: 400 });
  }

  const embedToken = nanoid(16);
  const [site] = await db
    .insert(sites)
    .values({
      workspaceId: workspace.id,
      name,
      domain,
      embedToken,
      allowAnonymous,
      requireModeration,
      notifyEmail: notifyEmail ?? null,
      accentColor,
    })
    .returning();

  return NextResponse.json(
    { site: { ...site, embedSnippet: embedSnippet(site.embedToken) } },
    { status: 201 }
  );
}
