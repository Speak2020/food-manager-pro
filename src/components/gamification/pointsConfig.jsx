// Points awarded for different actions
export const POINTS = {
  LESSON_COMPLETE: 10,
  FLASHCARD_MASTERED: 5,
  QUIZ_PASSED: 25,
  EXAM_PASSED: 100,
  WEEK_COMPLETE: 50,
  DAILY_STREAK: 5,
  WEEK_STREAK: 25,
  MONTH_STREAK: 100
};

// Badge definitions
export const BADGES = [
  {
    id: 'first_lesson',
    name: 'Getting Started',
    description: 'Complete your first lesson',
    icon: 'BookOpen',
    condition: (stats) => stats.lessonsCompleted >= 1
  },
  {
    id: 'week_warrior',
    name: 'Week Warrior',
    description: 'Complete all lessons in a week',
    icon: 'Trophy',
    condition: (stats) => stats.weeksCompleted >= 1
  },
  {
    id: 'all_weeks',
    name: 'Course Master',
    description: 'Complete all 5 weeks',
    icon: 'Award',
    condition: (stats) => stats.weeksCompleted >= 5
  },
  {
    id: 'flashcard_starter',
    name: 'Card Collector',
    description: 'Master 10 flashcards',
    icon: 'Brain',
    condition: (stats) => stats.cardsMastered >= 10
  },
  {
    id: 'flashcard_master',
    name: 'Memory Master',
    description: 'Master 50 flashcards',
    icon: 'Lightbulb',
    condition: (stats) => stats.cardsMastered >= 50
  },
  {
    id: 'quiz_ace',
    name: 'Quiz Ace',
    description: 'Pass a quiz with 90%+',
    icon: 'Target',
    condition: (stats) => stats.bestQuizScore >= 90
  },
  {
    id: 'exam_passer',
    name: 'Practice Champion',
    description: 'Pass a practice exam',
    icon: 'CheckCircle',
    condition: (stats) => stats.examsPassed >= 1
  },
  {
    id: 'perfect_score',
    name: 'Perfectionist',
    description: 'Score 100% on any test',
    icon: 'Star',
    condition: (stats) => stats.perfectScores >= 1
  },
  {
    id: 'offline_champion',
    name: 'Offline Champion',
    description: 'Use the app offline 5 times',
    icon: 'Wifi',
    condition: (stats) => stats.offlineUses >= 5
  },
  {
    id: 'food_safety_pro',
    name: 'Food Safety Pro',
    description: 'Earn 500 total points',
    icon: 'Shield',
    condition: (stats) => stats.totalPoints >= 500
  },
  {
    id: 'streak_3',
    name: '3-Day Streak',
    description: 'Study for 3 consecutive days',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 3
  },
  {
    id: 'streak_7',
    name: 'Week Streak',
    description: 'Study for 7 consecutive days',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 7
  },
  {
    id: 'streak_30',
    name: 'Month Streak',
    description: 'Study for 30 consecutive days',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 30
  },
  {
    id: 'all_flashcards',
    name: 'Full Deck Master',
    description: 'Master all flashcards',
    icon: 'Brain',
    condition: (stats) => stats.cardsMastered >= stats.totalCards && stats.totalCards > 0
  },
  {
    id: 'exam_master',
    name: 'Exam Master',
    description: 'Pass 5 practice exams',
    icon: 'Award',
    condition: (stats) => stats.examsPassed >= 5
  },
  {
    id: 'consistent_learner',
    name: 'Consistent Learner',
    description: 'Complete 25 lessons',
    icon: 'BookOpen',
    condition: (stats) => stats.lessonsCompleted >= 25
  }
];