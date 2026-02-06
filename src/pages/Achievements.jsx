import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Trophy, Award, Star, Target, Shield,
  BookOpen, Brain, Lightbulb, CheckCircle, Wifi, Zap, Medal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BADGES } from '@/components/gamification/pointsConfig';
import { calculateCurrentStreak, getLongestStreak } from '@/components/gamification/streakService';
import BadgeNotification from '@/components/gamification/BadgeNotification';
import { AnimatePresence } from 'framer-motion';

const iconMap = {
  BookOpen, Trophy, Award, Brain, Lightbulb, Target, 
  CheckCircle, Star, Wifi, Shield, Zap
};

export default function Achievements() {
  const [user, setUser] = useState(null);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [newBadge, setNewBadge] = useState(null);


  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
        
        // Fetch streaks
        const streak = await calculateCurrentStreak();
        const longest = await getLongestStreak();
        setCurrentStreak(streak);
        setLongestStreak(longest);
      } catch (e) {
        window.location.href = createPageUrl('Landing');
      }
    };
    fetchUser();
  }, []);

  const { data: userPoints = [] } = useQuery({
    queryKey: ['userPoints'],
    queryFn: () => base44.entities.UserPoints.list()
  });

  const { data: earnedBadges = [] } = useQuery({
    queryKey: ['userBadges'],
    queryFn: () => base44.entities.UserBadge.list()
  });

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });



  const totalPoints = userPoints.reduce((sum, p) => sum + p.points_earned, 0);
  const completedLessons = studyProgress.filter(p => p.completed).length;
  const masteredCards = flashcardProgress.filter(p => p.mastered).length;
  const totalCards = 40; // Total flashcards available
  const weeksCompleted = [1, 2, 3, 4, 5].filter(week => {
    const weekLessons = studyProgress.filter(p => p.week_number === week);
    return weekLessons.length >= 3 && weekLessons.every(l => l.completed);
  }).length;
  const bestQuizScore = quizScores.length > 0 ? Math.max(...quizScores.map(s => s.score)) : 0;
  const examsPassed = practiceExams.filter(e => e.passed).length;
  const perfectScores = [...quizScores, ...practiceExams].filter(s => s.score === 100).length;

  const stats = {
    lessonsCompleted: completedLessons,
    cardsMastered: masteredCards,
    totalCards,
    weeksCompleted,
    bestQuizScore,
    examsPassed,
    perfectScores,
    totalPoints,
    currentStreak,
    longestStreak,
    offlineUses: 0
  };

  const earnedBadgeIds = new Set(earnedBadges.map(b => b.badge_id));

  // Check for newly earned badges
  useEffect(() => {
    BADGES.forEach(badge => {
      const isEarned = badge.condition(stats);
      const alreadyHas = earnedBadgeIds.has(badge.id);
      
      if (isEarned && !alreadyHas) {
        setNewBadge(badge);
        setTimeout(() => setNewBadge(null), 5000);
      }
    });
  }, [stats, earnedBadges]);

  return (
    <div className="min-h-screen bg-sky-100">
      <AnimatePresence>
        {newBadge && (
          <BadgeNotification 
            badge={newBadge} 
            onClose={() => setNewBadge(null)} 
          />
        )}
      </AnimatePresence>
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80" 
            alt="Team success"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-4 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Achievements</h1>
                <p className="text-sm text-slate-500">Track your progress and rewards</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-amber-400 border-2 border-black px-4 py-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Zap className="w-5 h-5 text-black" />
              <span className="font-bold text-black text-xl">{totalPoints}</span>
              <span className="text-sm text-black">Points</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Medal className="w-6 h-6 text-[#5B21B6]" />
            <h2 className="text-2xl font-bold text-slate-800">Badges</h2>
            <span className="text-sm text-slate-500">
              {earnedBadges.length} / {BADGES.length} earned
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {BADGES.map((badge, index) => {
              const Icon = iconMap[badge.icon] || Trophy; // Fallback icon
              const isEarned = earnedBadgeIds.has(badge.id) || badge.condition(stats);
              
              // Map badge IDs to diverse realistic badge images
              const badgeImages = {
                'first_steps': 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80', // Kitchen chef
                'getting_started': 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80', // Chef preparing food
                'halfway_there': 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&q=80', // Mountain halfway
                'graduation_day': 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80', // Graduation cap
                'perfect_attendance': 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&q=80', // Calendar check
                'week_warrior': 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80', // Team success
                'quiz_master': 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&q=80', // Test paper
                'perfect_score': 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80', // Trophy gold
                'exam_ready': 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80', // Study desk
                'flashcard_fan': 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80', // Lightbulb idea
                'memory_master': 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&q=80', // Brain/puzzle
                'streak_starter': 'https://images.unsplash.com/photo-1476362555312-ab9e108a0b7e?w=400&q=80', // Fire starter
                'on_fire': 'https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?w=400&q=80', // Flames
                'unstoppable': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80', // Runner unstoppable
                'offline_warrior': 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&q=80', // Laptop offline
                'points_collector': 'https://images.unsplash.com/photo-1604594849809-dfedbc827105?w=400&q=80', // Coins/points
                'champion': 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=400&q=80' // Gold medal
              };
              
              // Define varied background colors (core app colors)
              const badgeColors = [
                'bg-amber-400', 'bg-[#2E0854] text-white', 'bg-sky-400', 
                'bg-green-400', 'bg-purple-400', 'bg-pink-400',
                'bg-teal-400', 'bg-orange-400', 'bg-indigo-400',
                'bg-rose-400', 'bg-cyan-400', 'bg-lime-400',
                'bg-fuchsia-400', 'bg-emerald-400', 'bg-violet-400',
                'bg-yellow-400', 'bg-red-400'
              ];
              
              const bgColor = isEarned ? badgeColors[index % badgeColors.length] : 'bg-gray-200';
              
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 border-4 border-black text-center relative overflow-hidden ${bgColor} ${
                    isEarned 
                      ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                      : 'opacity-60'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-3 border-2 border-black overflow-hidden relative">
                    <img 
                      src={badgeImages[badge.id] || 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&q=80'}
                      alt={badge.name}
                      className={`w-full h-full object-cover ${!isEarned ? 'grayscale opacity-50' : ''}`}
                    />
                    {!isEarned && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white text-2xl">🔒</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-sm mb-1">{badge.name}</h3>
                  <p className="text-xs text-slate-600">{badge.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="text-xl font-bold mb-4">Your Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-sky-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-[#5B21B6]">{completedLessons}</p>
              <p className="text-sm">Lessons</p>
            </div>
            <div className="p-4 bg-sky-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-[#5B21B6]">{masteredCards}</p>
              <p className="text-sm">Cards Mastered</p>
            </div>
            <div className="p-4 bg-sky-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-[#5B21B6]">{examsPassed}</p>
              <p className="text-sm">Exams Passed</p>
            </div>
            <div className="p-4 bg-sky-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-[#5B21B6]">{weeksCompleted}</p>
              <p className="text-sm">Weeks Done</p>
            </div>
            <div className="p-4 bg-amber-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-amber-600 flex items-center justify-center gap-1">
                <Zap className="w-6 h-6" />
                {currentStreak}
              </p>
              <p className="text-sm">Day Streak</p>
            </div>
            <div className="p-4 bg-amber-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-amber-600">{longestStreak}</p>
              <p className="text-sm">Longest Streak</p>
            </div>
            <div className="p-4 bg-purple-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-purple-600">{totalPoints}</p>
              <p className="text-sm">Total Points</p>
            </div>
            <div className="p-4 bg-purple-100 border-2 border-black text-center">
              <p className="text-2xl font-bold text-purple-600">{earnedBadges.length}</p>
              <p className="text-sm">Badges Earned</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}