import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { getSessionUser, getUserWorkspace } from '@/lib/auth-helpers';

export async function POST(_req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const workspace = await getUserWorkspace(user.id);
  if (!workspace) return NextResponse.json({ error: 'No workspace' }, { status: 400 });

  const stripe = getStripe();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: process.env.STRIPE_PRICE_PRO, quantity: 1 }],
    success_url: `${appUrl}/dashboard?upgraded=1`,
    cancel_url: `${appUrl}/billing`,
    metadata: { workspaceId: workspace.id, userId: user.id },
    customer_email: user.email ?? undefined,
  });

  return NextResponse.json({ url: session.url });
}
