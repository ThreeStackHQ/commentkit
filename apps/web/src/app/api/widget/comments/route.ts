import { NextRequest, NextResponse } from 'next/server';
import { db, sites, comments, eq, and, asc } from '@commentkit/db';
import { rateLimit } from '@/lib/rate-limit';
import { createHash } from 'crypto';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

function getIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '0.0.0.0';
}

function hashIp(ip: string): string {
  return createHash('sha256').update(ip).digest('hex');
}

export async function GET(req: NextRequest) {
  const ip = getIp(req);
  if (!rateLimit(`widget:${ip}`, 100, 60 * 1000)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: CORS_HEADERS }
    );
  }

  const { searchParams } = new URL(req.url);
  const siteKey = searchParams.get('siteKey');
  const pageUrl = searchParams.get('pageUrl');
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const perPage = 50;

  if (!siteKey || !pageUrl) {
    return NextResponse.json(
      { error: 'siteKey and pageUrl required' },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const [site] = await db
    .select()
    .from(sites)
    .where(eq(sites.embedToken, siteKey))
    .limit(1);
  if (!site)
    return NextResponse.json({ error: 'Invalid siteKey' }, { status: 404, headers: CORS_HEADERS });

  const allComments = await db
    .select()
    .from(comments)
    .where(
      and(
        eq(comments.siteId, site.id),
        eq(comments.pageUrl, pageUrl),
        eq(comments.isApproved, true),
        eq(comments.isDeleted, false),
        eq(comments.spam, false)
      )
    )
    .orderBy(asc(comments.createdAt));

  // Threaded: root comments (parentId null) first, then replies
  const roots = allComments.filter((c) => !c.parentId);
  const replies = allComments.filter((c) => !!c.parentId);
  const threaded = [...roots, ...replies];

  const total = threaded.length;
  const offset = (page - 1) * perPage;
  const paginated = threaded.slice(offset, offset + perPage);

  return NextResponse.json({ comments: paginated, total, page, perPage }, { headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  if (!rateLimit(`widget:${ip}`, 100, 60 * 1000)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: CORS_HEADERS }
    );
  }
  if (!rateLimit(`widget-post:${ip}`, 10, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: 'Comment rate limit exceeded (10/hr)' },
      { status: 429, headers: CORS_HEADERS }
    );
  }

  const body = await req.json();
  const { siteKey, pageUrl, pageTitle, authorName, authorEmail, content, parentId } = body;

  if (!siteKey || !pageUrl || !authorName || !authorEmail || !content) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const [site] = await db
    .select()
    .from(sites)
    .where(eq(sites.embedToken, siteKey))
    .limit(1);
  if (!site)
    return NextResponse.json({ error: 'Invalid siteKey' }, { status: 404, headers: CORS_HEADERS });

  const ipHash = hashIp(ip);
  const isApproved = !site.requireModeration;

  const [comment] = await db
    .insert(comments)
    .values({
      siteId: site.id,
      parentId: parentId ?? null,
      authorName,
      authorEmail,
      content,
      pageUrl,
      pageTitle: pageTitle ?? null,
      ipHash,
      isApproved,
    })
    .returning();

  // Async email notification (fire and forget)
  setImmediate(async () => {
    try {
      const { sendNewCommentEmail, sendReplyEmail } = await import('@/lib/notifications');
      await sendNewCommentEmail(site, comment);
      if (parentId) {
        const [parent] = await db
          .select()
          .from(comments)
          .where(eq(comments.id, parentId))
          .limit(1);
        if (parent) {
          await sendReplyEmail(parent, comment, site);
        }
      }
    } catch (e) {
      console.error('Email notification error:', e);
    }
  });

  return NextResponse.json({ comment }, { status: 201, headers: CORS_HEADERS });
}
