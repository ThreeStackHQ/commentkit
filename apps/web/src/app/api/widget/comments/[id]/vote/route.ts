import { NextRequest, NextResponse } from 'next/server';
import { db, sites, comments, commentVotes, eq, and, sql } from '@commentkit/db';
import { rateLimit } from '@/lib/rate-limit';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

function getIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '0.0.0.0';
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const ip = getIp(req);
  if (!rateLimit(`widget:${ip}`, 100, 60 * 1000)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: CORS_HEADERS }
    );
  }

  const body = await req.json();
  const { siteKey, fingerprint, value } = body;

  if (!siteKey || !fingerprint || (value !== 1 && value !== -1)) {
    return NextResponse.json(
      { error: 'siteKey, fingerprint, and value (1|-1) required' },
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

  const [comment] = await db
    .select()
    .from(comments)
    .where(and(eq(comments.id, params.id), eq(comments.siteId, site.id)))
    .limit(1);
  if (!comment)
    return NextResponse.json(
      { error: 'Comment not found' },
      { status: 404, headers: CORS_HEADERS }
    );

  // Get existing vote to compute delta
  const [existingVote] = await db
    .select()
    .from(commentVotes)
    .where(and(eq(commentVotes.commentId, params.id), eq(commentVotes.fingerprint, fingerprint)))
    .limit(1);

  const oldValue = existingVote?.value ?? 0;
  const delta = value - oldValue;

  // Upsert vote
  await db
    .insert(commentVotes)
    .values({ commentId: params.id, fingerprint, value })
    .onConflictDoUpdate({
      target: [commentVotes.commentId, commentVotes.fingerprint],
      set: { value },
    });

  // Update upvotes count atomically
  if (delta !== 0) {
    await db
      .update(comments)
      .set({ upvotes: sql`${comments.upvotes} + ${delta}` })
      .where(eq(comments.id, params.id));
  }

  const [updated] = await db
    .select()
    .from(comments)
    .where(eq(comments.id, params.id))
    .limit(1);

  return NextResponse.json(
    { upvotes: updated.upvotes, yourVote: value },
    { headers: CORS_HEADERS }
  );
}
