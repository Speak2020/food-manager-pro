import { base44 } from '@/api/base44Client';
import { POINTS } from './pointsConfig';

/**
 * Check if points have already been awarded for this action
 */
export async function hasAlreadyEarnedPoints(actionType, relatedId) {
  try {
    const existingPoints = await base44.entities.UserPoints.filter({
      action_type: actionType,
      related_id: relatedId
    });
    return existingPoints.length > 0;
  } catch (e) {
    console.error('Error checking existing points:', e);
    return false;
  }
}

/**
 * Award points only if not already awarded
 */
export async function awardPointsSafely(actionType, relatedId) {
  // Check if already awarded
  const alreadyAwarded = await hasAlreadyEarnedPoints(actionType, relatedId);
  
  if (alreadyAwarded) {
    console.log(`Points already awarded for ${actionType}:${relatedId}`);
    return { success: false, reason: 'already_awarded' };
  }

  // Validate points value
  const pointsToAward = POINTS[actionType.toUpperCase()];
  if (!pointsToAward || pointsToAward < 0) {
    console.error(`Invalid points value for ${actionType}`);
    return { success: false, reason: 'invalid_points' };
  }

  // Award points
  try {
    await base44.entities.UserPoints.create({
      action_type: actionType,
      points_earned: pointsToAward,
      related_id: relatedId
    });
    return { success: true, points: pointsToAward };
  } catch (e) {
    console.error('Error awarding points:', e);
    return { success: false, reason: 'create_failed', error: e };
  }
}

/**
 * Check if badge should be awarded based on current stats
 */
export async function checkAndAwardBadge(badge, stats) {
  // Check if already earned
  const existingBadges = await base44.entities.UserBadge.filter({
    badge_id: badge.id
  });
  
  if (existingBadges.length > 0) {
    return { success: false, reason: 'already_earned' };
  }

  // Check condition
  if (!badge.condition(stats)) {
    return { success: false, reason: 'condition_not_met' };
  }

  // Award badge
  try {
    await base44.entities.UserBadge.create({
      badge_id: badge.id,
      badge_name: badge.name,
      badge_description: badge.description,
      icon: badge.icon
    });
    return { success: true, badge };
  } catch (e) {
    console.error('Error awarding badge:', e);
    return { success: false, reason: 'create_failed', error: e };
  }
}