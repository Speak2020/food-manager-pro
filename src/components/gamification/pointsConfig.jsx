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

// Badge definitions - Food Safety Themed
export const BADGES = [
  {
    id: 'first_lesson',
    name: 'Kitchen Rookie',
    description: 'Take your first step into food safety',
    icon: 'BookOpen',
    condition: (stats) => stats.lessonsCompleted >= 1
  },
  {
    id: 'week_warrior',
    name: 'Line Cook',
    description: 'Master an entire week of training',
    icon: 'Trophy',
    condition: (stats) => stats.weeksCompleted >= 1
  },
  {
    id: 'all_weeks',
    name: 'Certified Manager',
    description: 'Complete all 5 weeks - Ready for the exam',
    icon: 'Award',
    condition: (stats) => stats.weeksCompleted >= 5
  },
  {
    id: 'flashcard_starter',
    name: 'Prep Cook',
    description: 'Master 10 essential food safety facts',
    icon: 'Brain',
    condition: (stats) => stats.cardsMastered >= 10
  },
  {
    id: 'flashcard_master',
    name: 'Recipe Master',
    description: 'Know your stuff - 50 flashcards mastered',
    icon: 'Lightbulb',
    condition: (stats) => stats.cardsMastered >= 50
  },
  {
    id: 'quiz_ace',
    name: 'Health Inspector',
    description: 'Score 90%+ - Nothing gets past you',
    icon: 'Target',
    condition: (stats) => stats.bestQuizScore >= 90
  },
  {
    id: 'exam_passer',
    name: 'Exam Ready',
    description: 'Pass your first practice exam',
    icon: 'CheckCircle',
    condition: (stats) => stats.examsPassed >= 1
  },
  {
    id: 'perfect_score',
    name: 'Zero Violations',
    description: 'Perfect 100% - Flawless execution',
    icon: 'Star',
    condition: (stats) => stats.perfectScores >= 1
  },
  {
    id: 'offline_champion',
    name: 'Power Outage Pro',
    description: 'Study without Wi-Fi like a true professional',
    icon: 'Wifi',
    condition: (stats) => stats.offlineUses >= 5
  },
  {
    id: 'food_safety_pro',
    name: 'ServSafe Warrior',
    description: '500 points - You take food safety seriously',
    icon: 'Shield',
    condition: (stats) => stats.totalPoints >= 500
  },
  {
    id: 'streak_3',
    name: 'Opening Shift',
    description: '3 days straight - Building the habit',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 3
  },
  {
    id: 'streak_7',
    name: 'Full Week Service',
    description: '7 days in a row - Consistent commitment',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 7
  },
  {
    id: 'streak_30',
    name: 'Iron Chef',
    description: '30 day streak - Unstoppable dedication',
    icon: 'Zap',
    condition: (stats) => stats.currentStreak >= 30
  },
  {
    id: 'all_flashcards',
    name: 'Walking Encyclopedia',
    description: 'Mastered every single flashcard',
    icon: 'Brain',
    condition: (stats) => stats.cardsMastered >= stats.totalCards && stats.totalCards > 0
  },
  {
    id: 'exam_master',
    name: 'Exam Veteran',
    description: 'Pass 5 practice exams - Ready for anything',
    icon: 'Award',
    condition: (stats) => stats.examsPassed >= 5
  },
  {
    id: 'consistent_learner',
    name: 'Head Chef in Training',
    description: '25 lessons completed - True dedication',
    icon: 'BookOpen',
    condition: (stats) => stats.lessonsCompleted >= 25
  }
];