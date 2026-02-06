import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    console.log('Starting trial expiration check...');
    
    // Get all users with trial status
    const users = await base44.asServiceRole.entities.User.list();
    const now = new Date();
    
    let expiredCount = 0;
    let activeTrials = 0;
    
    for (const u of users) {
      const status = u.subscription_status || u.data?.subscription_status;
      const trialEnd = u.trial_end_date || u.data?.trial_end_date;
      
      if (status === 'trial' && trialEnd) {
        const trialEndDate = new Date(trialEnd);
        
        if (now > trialEndDate) {
          // Trial has expired
          await base44.asServiceRole.entities.User.update(u.id, {
            subscription_status: 'expired'
          });
          console.log(`Expired trial for user: ${u.email}`);
          expiredCount++;
        } else {
          activeTrials++;
        }
      }
    }
    
    console.log(`Trial expiration check complete. Expired: ${expiredCount}, Active: ${activeTrials}`);
    
    return Response.json({
      success: true,
      expired_count: expiredCount,
      active_trials: activeTrials,
      total_users_checked: users.length
    });

  } catch (error) {
    console.error('Trial expiration check error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});