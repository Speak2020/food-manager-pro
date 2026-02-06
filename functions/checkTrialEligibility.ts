import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { email, ip_address } = await req.json();

    // Check 1: Has this user already had a trial?
    const currentStatus = user.subscription_status || user.data?.subscription_status;
    const hadTrial = user.trial_start_date || user.data?.trial_start_date;
    
    if (currentStatus === 'trial' || currentStatus === 'active' || hadTrial) {
      return Response.json({
        eligible: false,
        reason: 'already_used_trial',
        message: 'You already have an active subscription or have used your trial.'
      });
    }

    // Check 2: Block temporary/disposable email domains
    const disposableDomains = [
      'tempmail.com', 'guerrillamail.com', '10minutemail.com', 
      'throwaway.email', 'mailinator.com', 'trashmail.com',
      'yopmail.com', 'fakeinbox.com', 'maildrop.cc'
    ];
    
    const emailDomain = email.split('@')[1]?.toLowerCase();
    if (disposableDomains.includes(emailDomain)) {
      return Response.json({
        eligible: false,
        reason: 'disposable_email',
        message: 'Please use a permanent email address to start your trial.'
      });
    }

    // Check 3: Detect plus-sign email aliases (test+1@gmail.com, test+2@gmail.com)
    const baseEmail = email.split('+')[0] + '@' + emailDomain;
    if (baseEmail !== email) {
      // Check if base email already exists
      const existingUsers = await base44.asServiceRole.entities.User.filter({
        email: baseEmail
      });
      
      if (existingUsers.length > 0 && existingUsers[0].trial_start_date) {
        return Response.json({
          eligible: false,
          reason: 'duplicate_email',
          message: 'This email has already been used for a trial.'
        });
      }
    }

    // Check 4: IP address rate limiting (max 2 trials per IP)
    if (ip_address) {
      const recentTrials = await base44.asServiceRole.entities.AnalyticsEvent.filter({
        event_type: 'trial_started'
      });
      
      const ipTrials = recentTrials.filter(e => 
        e.metadata?.ip_address === ip_address
      );
      
      if (ipTrials.length >= 2) {
        return Response.json({
          eligible: false,
          reason: 'ip_limit_reached',
          message: 'Too many trials from this location. Please contact support if you need assistance.'
        });
      }
    }

    // Check 5: Email similarity check (test1@gmail.com, test2@gmail.com)
    const emailPrefix = email.split('@')[0];
    const numericSuffix = emailPrefix.match(/\d+$/);
    
    if (numericSuffix) {
      const basePrefix = emailPrefix.replace(/\d+$/, '');
      // Check for similar emails with numbers
      const allUsers = await base44.asServiceRole.entities.User.list();
      const similarEmails = allUsers.filter(u => {
        const otherPrefix = u.email.split('@')[0];
        return otherPrefix.startsWith(basePrefix) && 
               otherPrefix !== emailPrefix &&
               u.trial_start_date;
      });
      
      if (similarEmails.length >= 2) {
        return Response.json({
          eligible: false,
          reason: 'suspicious_pattern',
          message: 'Suspicious account activity detected. Please contact support.'
        });
      }
    }

    return Response.json({
      eligible: true,
      message: 'You are eligible for the free trial!'
    });

  } catch (error) {
    console.error('Trial eligibility check error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});