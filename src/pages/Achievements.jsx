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
import { BADGES } from '@/components/gamification/pointsConfig';

const iconMap = {
  BookOpen, Trophy, Award, Brain, Lightbulb, Target, 
  CheckCircle, Star, Wifi, Shield
};

export default function Achievements() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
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

  const { data: leaderboard = [] } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      // Fetch only top users by limiting queries
      const allUsers = await base44.entities.User.list();
      const allPoints = await base44.entities.UserPoints.list();
      
      const userScores = {};
      allPoints.forEach(point => {
        if (!userScores[point.created_by]) {
          userScores[point.created_by] = 0;
        }
        userScores[point.created_by] += (point.points_earned || 0);
      });

      return allUsers
        .map(u => ({
          email: u.email,
          name: u.full_name,
          points: userScores[u.email] || 0
        }))
        .sort((a, b) => {
          // Tie-breaking: higher points first, then alphabetically
          if (b.points !== a.points) return b.points - a.points;
          return (a.name || '').localeCompare(b.name || '');
        })
        .slice(0, 10);
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    cacheTime: 10 * 60 * 1000
  });

  const totalPoints = userPoints.reduce((sum, p) => sum + p.points_earned, 0);
  const completedLessons = studyProgress.filter(p => p.completed).length;
  const masteredCards = flashcardProgress.filter(p => p.mastered).length;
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
    weeksCompleted,
    bestQuizScore,
    examsPassed,
    perfectScores,
    totalPoints,
    offlineUses: 0 // Would track this separately
  };

  const earnedBadgeIds = new Set(earnedBadges.map(b => b.badge_id));

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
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
                <p className="text-sm text-slate-500">Your progress and rewards</p>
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
              
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 border-4 border-black text-center ${
                    isEarned 
                      ? 'bg-amber-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                      : 'bg-gray-200 opacity-60'
                  }`}
                >
                  <div className={`w-16 h-16 mx-auto mb-3 border-2 border-black flex items-center justify-center ${
                    isEarned ? 'bg-white' : 'bg-gray-300'
                  }`}>
                    <Icon className={`w-8 h-8 ${isEarned ? 'text-amber-600' : 'text-gray-400'}`} />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{badge.name}</h3>
                  <p className="text-xs text-slate-600">{badge.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold text-slate-800">Leaderboard</h2>
          </div>

          <div className="space-y-2">
            {leaderboard.map((entry, index) => {
              const isCurrentUser = entry.email === user?.email;
              const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
              
              return (
                <motion.div
                  key={entry.email}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className={`flex items-center justify-between p-4 border-2 ${
                    isCurrentUser 
                      ? 'border-[#5B21B6] bg-purple-50 font-bold' 
                      : 'border-gray-300 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold w-8">
                      {medal || `#${index + 1}`}
                    </span>
                    <div>
                      <p className={`font-bold ${isCurrentUser ? 'text-[#5B21B6]' : 'text-slate-800'}`}>
                        {entry.name || 'Anonymous'}
                        {isCurrentUser && ' (You)'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span className="font-bold">{entry.points}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {leaderboard.length === 0 && (
            <p className="text-center text-slate-500 py-8">
              No rankings yet. Complete lessons to earn points!
            </p>
          )}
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
          </div>
        </motion.div>
      </main>
    </div>
  );
}