import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'), {
  apiVersion: '2024-12-18.acacia'
});

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const { plan, user_email, user_id } = await req.json();
    
    // Allow checkout without authentication - user will be created after payment
    let customerEmail = user_email;
    let customerId = user_id;
    
    // If no user provided, Stripe will collect email during checkout
    const isGuestCheckout = !customerEmail;

    if (!plan || !user_email || !user_id) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Get or create Stripe customer
    let customer;
    if (user.stripe_customer_id) {
      customer = await stripe.customers.retrieve(user.stripe_customer_id);
    } else {
      customer = await stripe.customers.create({
        email: user_email,
        metadata: {
          user_id: user_id,
          base44_app_id: Deno.env.get('BASE44_APP_ID')
        }
      });

      // Save customer ID to user profile
      await base44.auth.updateMe({
        stripe_customer_id: customer.id
      });
    }

    // Determine price ID based on plan
    let priceId;
    let mode;
    
    if (plan === 'lifetime') {
      priceId = Deno.env.get('STRIPE_PRICE_ID_LIFETIME');
      mode = 'payment';
    } else if (plan === 'lifetime_basic') {
      priceId = Deno.env.get('STRIPE_PRICE_ID_LIFETIME_BASIC');
      mode = 'payment';
    } else if (plan === 'monthly') {
      priceId = Deno.env.get('STRIPE_PRICE_ID_MONTHLY');
      mode = 'subscription';
    }

    if (!priceId) {
      return Response.json({ error: 'Price ID not configured' }, { status: 500 });
    }

    // Create checkout session
    const sessionConfig = {
      customer: customer.id,
      line_items: [{
        price: priceId,
        quantity: 1
      }],
      mode: mode,
      success_url: `${req.headers.get('origin')}/Home?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/Pricing?payment=cancelled`,
      metadata: {
        user_id: user_id,
        plan: plan,
        base44_app_id: Deno.env.get('BASE44_APP_ID')
      }
    };

    const session = await stripe.checkout.sessions.create(sessionConfig);

    return Response.json({ url: session.url });

  } catch (error) {
    console.error('Checkout session error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});