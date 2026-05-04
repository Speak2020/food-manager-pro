import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import StudyTimer from '@/components/study/StudyTimer';
import BadgeUnlocker from '@/components/dashboard/BadgeUnlocker';

export default function GamificationRow({
  todayMinutes,
  dailyGoal,
  currentStreak,
  longestStreak,
  earnedBadges,
  recentBadges,
  completedLessons,
  overallProgress
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
      
      {/* Study Timer */}
      <div className="sm:col-span-2 lg:col-span-1">
        <StudyTimer
          dailyGoal={dailyGoal}
          todayMinutes={todayMinutes} />
      </div>

      {/* Streak Widget */}
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <div className="text-6xl">🔥</div>
          <div className="text-right">
            <div className="text-2xl sm:text-3xl font-bold text-white">{currentStreak}</div>
            <div className="text-xs text-white/80">day streak</div>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-white/90 mb-1 sm:mb-2">
          {overallProgress === 0
            ? "🌟 Complete your first lesson to start!"
            : currentStreak === 0
            ? "Start your streak today!"
            : currentStreak >= longestStreak
            ? "🔥 New record! Keep it up!"
            : `Best: ${longestStreak} days`}
        </p>
        <div className="text-xs text-white/70">
          {overallProgress === 0
            ? "Build consistency with daily study"
            : "Study daily to maintain your streak"}
        </div>
      </div>

      {/* Recent Badges */}
      <BadgeUnlocker
        recentBadges={recentBadges}
        earnedBadges={earnedBadges}
        completedLessons={completedLessons}
        overallProgress={overallProgress}
      />

      {/* Personal Progress */}
      <div className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:col-span-2 lg:col-span-1">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Target className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
          <h3 className="font-bold text-sm sm:text-base text-slate-800">My Progress</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
            <div className="flex items-center gap-2">
              <span className="text-lg">📚</span>
              <span className="text-sm font-medium">Lessons</span>
            </div>
            <span className="text-lg font-bold text-slate-700">{completedLessons}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-amber-50 border-2 border-amber-200">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔥</span>
              <span className="text-sm font-medium">Streak</span>
            </div>
            <span className="text-lg font-bold text-amber-600">{currentStreak} days</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-slate-700" />
              <span className="text-sm font-medium">Badges</span>
            </div>
            <span className="text-lg font-bold text-slate-700">{earnedBadges.length}</span>
          </div>
        </div>
        <Link to={createPageUrl('Achievements')}>
          <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
            View All Achievements
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}