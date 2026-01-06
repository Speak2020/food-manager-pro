import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { POINTS } from './pointsConfig';
import { awardPointsSafely } from './pointsService';

/**
 * Record today's study activity
 */
export async function recordStudyActivity() {
  const today = format(new Date(), 'yyyy-MM-dd');
  
  try {
    const existingToday = await base44.entities.StudyStreak.filter({
      date: today
    });
    
    if (existingToday.length > 0) {
      // Already recorded today, increment count
      await base44.entities.StudyStreak.update(existingToday[0].id, {
        activities_count: (existingToday[0].activities_count || 0) + 1
      });
    } else {
      // First activity today
      await base44.entities.StudyStreak.create({
        date: today,
        activities_count: 1
      });
      
      // Check if this continues a streak
      const streak = await calculateCurrentStreak();
      
      // Award streak bonuses
      if (streak === 3) {
        await awardPointsSafely('daily_streak', `streak_3_${today}`);
      } else if (streak === 7) {
        await awardPointsSafely('week_streak', `streak_7_${today}`);
      } else if (streak === 30) {
        await awardPointsSafely('month_streak', `streak_30_${today}`);
      }
    }
  } catch (e) {
    console.error('Failed to record study activity:', e);
  }
}

/**
 * Calculate current study streak
 */
export async function calculateCurrentStreak() {
  try {
    const allStreaks = await base44.entities.StudyStreak.list('-date');
    if (allStreaks.length === 0) return 0;
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < allStreaks.length; i++) {
      const streakDate = new Date(allStreaks[i].date);
      streakDate.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today - streakDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === i) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  } catch (e) {
    console.error('Failed to calculate streak:', e);
    return 0;
  }
}

/**
 * Get longest streak
 */
export async function getLongestStreak() {
  try {
    const allStreaks = await base44.entities.StudyStreak.list('-date');
    if (allStreaks.length === 0) return 0;
    
    let longestStreak = 1;
    let currentStreak = 1;
    
    for (let i = 1; i < allStreaks.length; i++) {
      const prevDate = new Date(allStreaks[i - 1].date);
      const currDate = new Date(allStreaks[i].date);
      
      const daysDiff = Math.floor((prevDate - currDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 1) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }
    
    return longestStreak;
  } catch (e) {
    console.error('Failed to get longest streak:', e);
    return 0;
  }
}