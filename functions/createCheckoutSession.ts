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
    const isGuestCheckout = !user_email || !user_id;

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

    // Build session config
    const sessionConfig = {
      line_items: [{
        price: priceId,
        quantity: 1
      }],
      mode: mode,
      success_url: `${req.headers.get('origin')}/Intro?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/Pricing?payment=cancelled`,
      metadata: {
        user_id: user_id || 'guest',
        plan: plan,
        base44_app_id: Deno.env.get('BASE44_APP_ID')
      }
    };

    // Handle customer for authenticated or guest users
    if (!isGuestCheckout) {
      // Try to get existing user's Stripe customer
      try {
        const userData = await base44.auth.me();
        
        if (userData?.stripe_customer_id) {
          sessionConfig.customer = userData.stripe_customer_id;
        } else {
          // Create new customer for authenticated user
          const customer = await stripe.customers.create({
            email: user_email,
            metadata: {
              user_id: user_id,
              base44_app_id: Deno.env.get('BASE44_APP_ID')
            }
          });
          
          sessionConfig.customer = customer.id;
          
          // Save customer ID to user profile
          await base44.auth.updateMe({
            stripe_customer_id: customer.id
          });
        }
      } catch (authError) {
        // Not authenticated, use email
        sessionConfig.customer_email = user_email;
      }
    } else {
      // Guest checkout - Stripe will collect email
      sessionConfig.customer_creation = 'always';
    }

    const session = await stripe.checkout.sessions.create(sessionConfig);

    return Response.json({ url: session.url });

  } catch (error) {
    console.error('Checkout session error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});