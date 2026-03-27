import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'), {
  apiVersion: '2024-12-18.acacia'
});

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { session_id } = await req.json();

    if (!session_id) {
      return Response.json({ error: 'Missing session_id' }, { status: 400 });
    }

    // Retrieve the checkout session from Stripe
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== 'paid') {
      return Response.json({ success: false, message: 'Payment not completed' });
    }

    const plan = session.metadata?.plan;

    // Update the user's subscription status
    if (plan === 'lifetime' || plan === 'lifetime_basic') {
      await base44.asServiceRole.entities.User.update(user.id, {
        subscription_status: 'active',
        subscription_plan: plan,
        stripe_customer_id: session.customer
      });
    } else if (plan === 'monthly') {
      await base44.asServiceRole.entities.User.update(user.id, {
        subscription_status: 'active',
        subscription_plan: 'monthly',
        stripe_customer_id: session.customer,
        stripe_subscription_id: session.subscription
      });
    }

    return Response.json({ success: true, plan });

  } catch (error) {
    console.error('Verify payment error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});