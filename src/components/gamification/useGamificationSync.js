import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { BADGES } from '@/components/gamification/pointsConfig';
import { recordStudyActivity, calculateCurrentStreak } from '@/components/gamification/streakService';
import { checkAndAwardBadge } from '@/components/gamification/pointsService';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';

/**
 * Aggregates user stats and checks for newly-earned badges.
 * Records daily study activity so streaks are tracked.
 * Calls onBadgesUnlocked with any newly-awarded badges (once each).
 */
export function useGamificationSync({ onBadgesUnlocked } = {}) {
  const hasRunRef = useRef(false);

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });
  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });
  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });
  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });
  const { data: userPoints = [] } = useQuery({
    queryKey: ['userPoints'],
    queryFn: () => base44.entities.UserPoints.list()
  });
  const { data: earnedBadges = [] } = useQuery({
    queryKey: ['userBadges'],
    queryFn: () => base44.entities.UserBadge.list()
  });

  useEffect(() => {
    // Wait until we have at least some progress data and only run once per mount
    if (hasRunRef.current) return;
    if (studyProgress.length === 0 && quizScores.length === 0 && flashcardProgress.length === 0 && practiceExams.length === 0) {
      return;
    }

    hasRunRef.current = true;

    const run = async () => {
      try {
        // 1) Record today's study activity (drives streak tracking)
        await recordStudyActivity();

        // 2) Aggregate stats
        const totalLessons = curriculumData.reduce((acc, w) => acc + w.topics.length, 0);
        const lessonsCompleted = studyProgress.filter(p => p.completed).length;

        // Calculate completed weeks
        const completedWeeks = curriculumData.filter(week => {
          const weekLessonIds = week.topics.map(t => t.id);
          return weekLessonIds.every(id =>
            studyProgress.some(p => p.lesson_id === id && p.completed)
          );
        }).length;

        const totalCards = Object.values(flashcards).flat().length;
        const cardsMastered = flashcardProgress.filter(
          p => p.mastery_level === 'known' || p.mastered
        ).length;

        const bestQuizScore = quizScores.length > 0
          ? Math.max(...quizScores.map(s => s.score || 0))
          : 0;
        const perfectScores = quizScores.filter(s => s.score >= 100).length;

        const examsPassed = practiceExams.filter(e => e.passed).length;

        const totalPoints = userPoints.reduce((sum, p) => sum + (p.points_earned || 0), 0);
        const currentStreak = await calculateCurrentStreak();

        const stats = {
          lessonsCompleted,
          totalLessons,
          weeksCompleted: completedWeeks,
          cardsMastered,
          totalCards,
          bestQuizScore,
          perfectScores,
          examsPassed,
          totalPoints,
          currentStreak,
          offlineUses: 0 // not tracked in this loop
        };

        // 3) Check all badges
        const unlocked = [];
        for (const badge of BADGES) {
          const result = await checkAndAwardBadge(badge, stats);
          if (result.success) {
            unlocked.push(badge);
          }
        }

        if (unlocked.length > 0 && onBadgesUnlocked) {
          onBadgesUnlocked(unlocked);
        }
      } catch (e) {
        console.error('Gamification sync failed:', e);
      }
    };

    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studyProgress, quizScores, flashcardProgress, practiceExams, userPoints, earnedBadges]);

  return null;
}