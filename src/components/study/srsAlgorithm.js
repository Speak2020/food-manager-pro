/**
 * SM-2 Spaced Repetition Algorithm (shared logic)
 * quality: 0 (wrong), 1 (hard), 2 (good), 3 (easy)
 */

export function calculateNextReview(quality, currentInterval = 0, easeFactor = 2.5, consecutiveCorrect = 0) {
  let newEaseFactor = easeFactor;
  let newInterval = currentInterval;
  let newConsecutiveCorrect = consecutiveCorrect;

  if (quality === 0) {
    // Wrong answer - reset to beginning
    newInterval = 0;
    newConsecutiveCorrect = 0;
    newEaseFactor = Math.max(1.3, easeFactor - 0.2);
  } else {
    newConsecutiveCorrect += 1;
    newEaseFactor = Math.max(1.3, easeFactor + (0.1 - (3 - quality) * 0.08));

    if (newConsecutiveCorrect === 1) {
      newInterval = 1; // Review tomorrow
    } else if (newConsecutiveCorrect === 2) {
      newInterval = 3; // Review in 3 days
    } else {
      newInterval = Math.round(Math.max(currentInterval, 1) * newEaseFactor);
    }
  }

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);

  return {
    interval_days: newInterval,
    ease_factor: newEaseFactor,
    consecutive_correct: newConsecutiveCorrect,
    next_review_date: nextReviewDate.toISOString()
  };
}

/**
 * Map a mastery_level (used in the Flashcards UI) to an SRS quality score.
 * 'known' = easy (3), 'learning' = good (2), 'needs_review' = wrong (0)
 */
export function masteryLevelToQuality(masteryLevel) {
  if (masteryLevel === 'known') return 3;
  if (masteryLevel === 'learning') return 2;
  return 0;
}

/**
 * Compute the new mastery_level given SRS output.
 */
export function computeMasteryLevel(quality, consecutiveCorrect) {
  if (quality === 0) return 'needs_review';
  if (consecutiveCorrect >= 3) return 'known';
  return 'learning';
}