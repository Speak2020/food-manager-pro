import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const trialEvents = await base44.asServiceRole.entities.AnalyticsEvent.filter({
      event_type: 'trial_started'
    });

    const allUsers = await base44.asServiceRole.entities.User.list();

    // Fraud detection
    const ipCounts = {};
    const similarEmails = {};
    const expiredTrials = [];

    trialEvents.forEach(event => {
      const ip = event.metadata?.ip_address;
      if (ip) {
        ipCounts[ip] = (ipCounts[ip] || 0) + 1;
      }
    });

    allUsers.forEach(u => {
      const email = u.email;
      const prefix = email.split('@')[0];
      
      // Plus-sign aliases
      if (email.includes('+')) {
        const baseEmail = email.split('+')[0] + '@' + email.split('@')[1];
        similarEmails[baseEmail] = similarEmails[baseEmail] || [];
        similarEmails[baseEmail].push(email);
      }
      
      // Numeric suffixes
      const numMatch = prefix.match(/^([a-z]+)(\d+)$/i);
      if (numMatch) {
        const baseName = numMatch[1];
        similarEmails[baseName] = similarEmails[baseName] || [];
        similarEmails[baseName].push(email);
      }

      // Expired trials
      const status = u.subscription_status || u.data?.subscription_status;
      const trialEnd = u.trial_end_date || u.data?.trial_end_date;
      if (status === 'trial' && trialEnd) {
        const now = new Date();
        if (now > new Date(trialEnd)) {
          const daysOverdue = Math.floor((now - new Date(trialEnd)) / (1000 * 60 * 60 * 24));
          expiredTrials.push({ email: u.email, daysOverdue });
        }
      }
    });

    const suspiciousIPs = Object.entries(ipCounts).filter(([_, count]) => count >= 2);
    const suspiciousEmailGroups = Object.entries(similarEmails).filter(([_, emails]) => emails.length >= 2);

    // Only send email if fraud detected
    if (suspiciousIPs.length === 0 && suspiciousEmailGroups.length === 0 && expiredTrials.length === 0) {
      console.log('No fraud detected - skipping email');
      return Response.json({ message: 'No fraud detected' });
    }

    // Build email content
    let emailBody = '<h2>🚨 Trial Fraud Alert</h2><p>Suspicious activity detected in your app:</p>';

    if (suspiciousIPs.length > 0) {
      emailBody += `<h3>⚠️ Multiple Trials from Same IP (${suspiciousIPs.length} IPs)</h3><ul>`;
      suspiciousIPs.slice(0, 5).forEach(([ip, count]) => {
        emailBody += `<li><strong>IP ${ip}</strong>: ${count} trials</li>`;
      });
      emailBody += '</ul>';
    }

    if (suspiciousEmailGroups.length > 0) {
      emailBody += `<h3>📧 Suspicious Email Patterns (${suspiciousEmailGroups.length} groups)</h3><ul>`;
      suspiciousEmailGroups.slice(0, 5).forEach(([base, emails]) => {
        emailBody += `<li><strong>Pattern ${base}*</strong>: ${emails.join(', ')}</li>`;
      });
      emailBody += '</ul>';
    }

    if (expiredTrials.length > 0) {
      emailBody += `<h3>⏰ Overdue Trials (${expiredTrials.length} users)</h3><ul>`;
      expiredTrials.slice(0, 5).forEach(item => {
        emailBody += `<li><strong>${item.email}</strong>: ${item.daysOverdue} days overdue</li>`;
      });
      emailBody += '</ul>';
    }

    emailBody += '<p><a href="https://app.base44.com">View Fraud Monitor Dashboard →</a></p>';

    // Get admin email
    const adminEmail = user.email;

    await base44.asServiceRole.integrations.Core.SendEmail({
      to: adminEmail,
      subject: `🚨 Trial Fraud Alert - ${suspiciousIPs.length + suspiciousEmailGroups.length + expiredTrials.length} Issues Detected`,
      body: emailBody
    });

    console.log(`Fraud alert sent to ${adminEmail}`);

    return Response.json({
      success: true,
      alert_sent: true,
      suspicious_ips: suspiciousIPs.length,
      suspicious_emails: suspiciousEmailGroups.length,
      expired_trials: expiredTrials.length
    });

  } catch (error) {
    console.error('Fraud alert error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});