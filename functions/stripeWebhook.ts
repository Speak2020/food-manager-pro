import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'), {
  apiVersion: '2024-12-18.acacia'
});

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const signature = req.headers.get('stripe-signature');
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');

  if (!signature || !webhookSecret) {
    return Response.json({ error: 'Missing signature or webhook secret' }, { status: 400 });
  }

  try {
    const body = await req.text();
    
    // Verify webhook signature using async method (required for Deno)
    const event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      webhookSecret
    );

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const userId = session.metadata.user_id;
        const plan = session.metadata.plan;
        const userEmail = session.customer_details?.email || session.customer_email;

        // Check if user exists
        let userExists = false;
        try {
          const existingUser = await base44.asServiceRole.entities.User.get(userId);
          userExists = !!existingUser;
        } catch (error) {
          userExists = false;
        }

        const updateData = {
          subscription_status: 'active',
          stripe_customer_id: session.customer
        };

        if (plan === 'lifetime') {
          updateData.subscription_plan = 'lifetime';
        } else if (plan === 'lifetime_basic') {
          updateData.subscription_plan = 'lifetime_basic';
        } else if (plan === 'monthly') {
          updateData.subscription_plan = 'monthly';
          updateData.stripe_subscription_id = session.subscription;
        }

        if (userExists) {
          // Update existing user with subscription data
          await base44.asServiceRole.entities.User.update(userId, updateData);
        } else {
          // User authenticated but not in database yet (new registration)
          // Just update - Base44 creates user record on first login automatically
          try {
            await base44.asServiceRole.entities.User.update(userId, updateData);
          } catch (updateError) {
            console.error('User not yet in database, will be updated on first app access:', updateError);
            // This is expected - user will be created on first app access
            // Store payment in a temporary tracking system or they'll get access after login
          }
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const customerId = subscription.customer;

        // Find user by customer ID
        const users = await base44.asServiceRole.entities.User.filter({
          stripe_customer_id: customerId
        });

        if (users.length > 0) {
          const user = users[0];
          
          if (subscription.status === 'active') {
            await base44.asServiceRole.entities.User.update(user.id, {
              subscription_status: 'active',
              subscription_plan: 'monthly'
            });
          } else if (subscription.status === 'canceled' || subscription.status === 'incomplete_expired') {
            await base44.asServiceRole.entities.User.update(user.id, {
              subscription_status: 'cancelled',
              subscription_end_date: new Date(subscription.current_period_end * 1000).toISOString()
            });
          }
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const customerId = subscription.customer;

        const users = await base44.asServiceRole.entities.User.filter({
          stripe_customer_id: customerId
        });

        if (users.length > 0) {
          const user = users[0];
          await base44.asServiceRole.entities.User.update(user.id, {
            subscription_status: 'cancelled',
            subscription_end_date: new Date().toISOString()
          });
        }
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        const customerId = invoice.customer;

        const users = await base44.asServiceRole.entities.User.filter({
          stripe_customer_id: customerId
        });

        if (users.length > 0) {
          const user = users[0];
          // Optionally notify user or update status
          console.log(`Payment failed for user ${user.id}`);
        }
        break;
      }
    }

    return Response.json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    return Response.json({ error: error.message }, { status: 400 });
  }
});