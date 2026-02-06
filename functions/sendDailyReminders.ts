import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }
    
    console.log('Starting daily study reminders...');
    
    // Get all users
    const allUsers = await base44.asServiceRole.entities.User.list();
    console.log(`Found ${allUsers.length} users`);
    
    let sentCount = 0;
    let skippedCount = 0;
    
    for (const user of allUsers) {
      try {
        // Get user's study activity from today
        const today = new Date().toISOString().split('T')[0];
        const studyStreaks = await base44.asServiceRole.entities.StudyStreak.filter({
          created_by: user.email,
          date: today
        });
        
        // Skip if user already studied today
        if (studyStreaks.length > 0) {
          console.log(`User ${user.email} already studied today, skipping`);
          skippedCount++;
          continue;
        }
        
        // Get user's current streak
        const allStreaks = await base44.asServiceRole.entities.StudyStreak.filter({
          created_by: user.email
        });
        
        const sortedStreaks = allStreaks.sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        
        let currentStreak = 0;
        const today_ms = new Date(today).getTime();
        
        for (let i = 0; i < sortedStreaks.length; i++) {
          const streakDate = new Date(sortedStreaks[i].date).getTime();
          const daysDiff = Math.floor((today_ms - streakDate) / (1000 * 60 * 60 * 24));
          
          if (daysDiff === i + 1) {
            currentStreak++;
          } else {
            break;
          }
        }
        
        // Get user's progress
        const studyProgress = await base44.asServiceRole.entities.StudyProgress.filter({
          created_by: user.email
        });
        const completedLessons = studyProgress.filter(p => p.completed).length;
        
        // Personalize message based on streak and progress
        let message = `Hi ${user.full_name || 'there'},\n\n`;
        
        if (currentStreak === 0) {
          message += `Start your study streak today! Even 5 minutes of practice helps build the habit.\n\n`;
        } else if (currentStreak === 1) {
          message += `You have a 1-day streak! 🔥 Keep it alive today!\n\n`;
        } else {
          message += `Don't break your ${currentStreak}-day streak! 🔥 You're on a roll!\n\n`;
        }
        
        if (completedLessons === 0) {
          message += `Get started with Week 1: Foundations & The 'Why' of Food Safety.\n\n`;
        } else {
          message += `You've completed ${completedLessons} lessons. Keep up the momentum!\n\n`;
        }
        
        message += `Quick study options today:\n`;
        message += `• Review 5 flashcards (2 minutes)\n`;
        message += `• Complete one lesson (10 minutes)\n`;
        message += `• Take a quick quiz (5 minutes)\n\n`;
        message += `Stay consistent, pass your ServSafe exam!\n\n`;
        message += `Your ServSafe Manager Training App`;
        
        // Send email
        await base44.asServiceRole.integrations.Core.SendEmail({
          from_name: 'ServSafe Manager Training',
          to: user.email,
          subject: currentStreak > 0 
            ? `🔥 Don't break your ${currentStreak}-day streak!`
            : '📚 Your daily study reminder',
          body: message
        });
        
        console.log(`Sent reminder to ${user.email}`);
        sentCount++;
        
      } catch (userError) {
        console.error(`Error processing user ${user.email}:`, userError.message);
      }
    }
    
    console.log(`Daily reminders complete: ${sentCount} sent, ${skippedCount} skipped`);
    
    return Response.json({
      success: true,
      sent: sentCount,
      skipped: skippedCount,
      total: allUsers.length
    });
    
  } catch (error) {
    console.error('Error in sendDailyReminders:', error);
    return Response.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
});