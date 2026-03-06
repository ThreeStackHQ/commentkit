import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { db, workspaces, subscriptions, eq } from '@commentkit/db';
import type Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const body = await req.text();
  const sig = req.headers.get('stripe-signature') ?? '';

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET ?? ''
    );
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const obj = event.data.object as Record<string, any>;

  if (event.type === 'checkout.session.completed') {
    const workspaceId = obj.metadata?.workspaceId;
    if (workspaceId) {
      await db
        .update(workspaces)
        .set({ plan: 'pro', stripeCustomerId: obj.customer as string, updatedAt: new Date() })
        .where(eq(workspaces.id, workspaceId));
    }
  }

  if (
    event.type === 'customer.subscription.created' ||
    event.type === 'customer.subscription.updated'
  ) {
    const sub = obj as Stripe.Subscription;
    const [workspace] = await db
      .select()
      .from(workspaces)
      .where(eq(workspaces.stripeCustomerId, sub.customer as string))
      .limit(1);

    if (workspace) {
      const plan = sub.status === 'active' ? 'pro' : 'free';
      await db
        .update(workspaces)
        .set({ plan, stripeSubscriptionId: sub.id, updatedAt: new Date() })
        .where(eq(workspaces.id, workspace.id));

      await db
        .insert(subscriptions)
        .values({
          workspaceId: workspace.id,
          stripeSubscriptionId: sub.id,
          status: sub.status,
          priceId: sub.items.data[0]?.price.id ?? '',
          currentPeriodStart: new Date((sub as any).current_period_start * 1000),
          currentPeriodEnd: new Date((sub as any).current_period_end * 1000),
        })
        .onConflictDoUpdate({
          target: subscriptions.stripeSubscriptionId,
          set: {
            status: sub.status,
            currentPeriodStart: new Date((sub as any).current_period_start * 1000),
            currentPeriodEnd: new Date((sub as any).current_period_end * 1000),
            updatedAt: new Date(),
          },
        });
    }
  }

  if (event.type === 'customer.subscription.deleted') {
    const sub = obj as Stripe.Subscription;
    const [workspace] = await db
      .select()
      .from(workspaces)
      .where(eq(workspaces.stripeSubscriptionId, sub.id))
      .limit(1);

    if (workspace) {
      await db
        .update(workspaces)
        .set({ plan: 'free', stripeSubscriptionId: null, updatedAt: new Date() })
        .where(eq(workspaces.id, workspace.id));

      await db
        .update(subscriptions)
        .set({ status: 'canceled', updatedAt: new Date() })
        .where(eq(subscriptions.stripeSubscriptionId, sub.id));
    }
  }

  return NextResponse.json({ received: true });
}
