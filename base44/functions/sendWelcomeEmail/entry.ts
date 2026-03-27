import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userName = user.full_name || 'Future Manager';
    const userEmail = user.email;

    const emailBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #334155; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%); color: white; padding: 30px; text-align: center; border: 4px solid #000; }
    .content { background: white; padding: 30px; border: 4px solid #000; border-top: none; }
    .button { display: inline-block; background: #5B21B6; color: white; padding: 12px 24px; text-decoration: none; border: 2px solid #000; font-weight: bold; margin: 10px 0; }
    .tip { background: #F0F9FF; border-left: 4px solid #0EA5E9; padding: 15px; margin: 15px 0; }
    .resource { background: #F8FAFC; padding: 15px; margin: 10px 0; border: 2px solid #E2E8F0; }
    .footer { text-align: center; padding: 20px; color: #64748B; font-size: 14px; }
    h2 { color: #5B21B6; margin-top: 25px; }
    ul { padding-left: 20px; }
    li { margin: 8px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">🎓 Welcome to ServSafe Training!</h1>
    </div>
    
    <div class="content">
      <h2>Hi ${userName}! 👋</h2>
      
      <p>Congratulations on taking the first step toward your ServSafe Manager Certification! You've joined 10,000+ food service professionals who've used this platform to pass their exam and advance their careers.</p>

      <div class="tip">
        <strong>💡 Pro Tip:</strong> 94% of our users who complete the full 5-week curriculum pass on their first attempt. Stay consistent and you'll be certified in no time!
      </div>

      <h2>🚀 Get Started in 3 Steps</h2>
      <ol>
        <li><strong>Complete Week 1:</strong> Start with "Foundations & The Why of Food Safety" to understand the real-world impact of food safety.</li>
        <li><strong>Practice Daily:</strong> Spend 20-30 minutes with flashcards or lessons. Small daily progress adds up!</li>
        <li><strong>Take Practice Exams:</strong> Test yourself weekly to track progress and identify weak areas.</li>
      </ol>

      <h2>📚 Essential Resources</h2>
      
      <div class="resource">
        <strong>🧠 Interactive Flashcards</strong><br>
        50+ cards covering temperatures, pathogens, and procedures. Perfect for quick study sessions during breaks.
      </div>

      <div class="resource">
        <strong>🌡️ Temperature Checker Tool</strong><br>
        Instant validation for cooking temps, danger zones, and cooling processes. Use it daily in your kitchen!
      </div>

      <div class="resource">
        <strong>🎯 Real-World Scenarios</strong><br>
        Practice making food safety decisions with 60+ realistic situations. Great for building practical knowledge.
      </div>

      <div class="resource">
        <strong>📱 Offline Study Mode</strong><br>
        All content works without internet. Download and study anywhere, anytime.
      </div>

      <h2>📅 Your 5-Week Study Plan</h2>
      <ul>
        <li><strong>Week 1:</strong> Foundations & Food Safety Culture</li>
        <li><strong>Week 2:</strong> Personal Hygiene & The Safe Food Handler</li>
        <li><strong>Week 3:</strong> Flow of Food - Purchasing to Storage</li>
        <li><strong>Week 4:</strong> Flow of Food - Preparation to Service</li>
        <li><strong>Week 5:</strong> Operations, Sanitation & Pest Management</li>
      </ul>

      <div class="tip">
        <strong>🏆 Stay Motivated:</strong> Earn points and badges as you progress. Compete on the leaderboard and track your streak!
      </div>

      <h2>💬 Need Help?</h2>
      <p>Use our AI Study Assistant for personalized help, concept explanations, and study note generation. It's available 24/7 to answer your food safety questions.</p>

      <div style="text-align: center; margin: 30px 0;">
        <a href="${Deno.env.get('APP_URL') || 'https://yourapp.base44.com'}" class="button">
          Start Learning Now →
        </a>
      </div>

      <p><strong>Remember:</strong> Consistency beats intensity. Just 20 minutes a day for 5 weeks, and you'll be certification-ready!</p>

      <p>Let's get you certified! 🎉</p>

      <p style="margin-top: 30px;">
        Best regards,<br>
        <strong>The ServSafe Training Team</strong><br>
        <em>Powered by Speak Life Learning Academy</em>
      </p>
    </div>

    <div class="footer">
      <p>Questions? Reply to this email - we're here to help!</p>
      <p style="font-size: 12px; color: #94A3B8;">
        You're receiving this because you signed up for ServSafe Manager Training.<br>
        This is a one-time welcome email.
      </p>
    </div>
  </div>
</body>
</html>
    `;

    // Send email using Core integration
    await base44.asServiceRole.integrations.Core.SendEmail({
      from_name: 'ServSafe Training',
      to: userEmail,
      subject: `🎓 Welcome ${userName}! Your Food Safety Journey Starts Now`,
      body: emailBody
    });

    return Response.json({ 
      success: true, 
      message: 'Welcome email sent successfully' 
    });

  } catch (error) {
    console.error('Error sending welcome email:', error);
    return Response.json({ 
      error: error.message || 'Failed to send welcome email' 
    }, { status: 500 });
  }
});