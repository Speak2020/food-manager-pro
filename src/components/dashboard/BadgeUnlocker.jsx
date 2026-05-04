import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Medal, BookOpen, Zap, Lock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BADGES } from '@/components/gamification/pointsConfig';

const iconMap = {
  BookOpen, Medal, Award, Zap
};

export default function BadgeUnlocker({ recentBadges, earnedBadges, completedLessons, overallProgress }) {
  return (
    <div className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-2 mb-2 sm:mb-3">
        <Medal className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
        <h3 className="font-bold text-sm sm:text-base text-slate-800">
          {overallProgress === 0 ? 'Unlock Badges' : 'Recent Badges'}
        </h3>
      </div>

      {recentBadges.length > 0 ? (
        <div className="space-y-2">
          {recentBadges.map((badge) => {
            const badgeConfig = BADGES.find((b) => b.id === badge.badge_id);
            const Icon = badgeConfig ? iconMap[badgeConfig.icon] || Award : Award;
            return (
              <div key={badge.id} className="flex items-center gap-2 p-2 bg-amber-50 border-2 border-amber-200">
                <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center">
                  <Icon className="w-4 h-4 text-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">{badge.badge_name}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-slate-600 mb-3">
            {overallProgress === 0
              ? '🏆 Start earning badges now!'
              : 'Keep going to unlock more badges!'}
          </p>

          {/* Preview Badge: First Steps */}
          <div className="flex items-center justify-between p-2 bg-slate-50 border-2 border-slate-300 relative">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-300 border-2 border-black flex items-center justify-center relative">
                <BookOpen className="w-4 h-4 text-slate-600" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Lock className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-700">First Steps</p>
                <p className="text-xs text-slate-500">{completedLessons}/1 lessons</p>
              </div>
            </div>
            <div className="w-12 h-1.5 bg-slate-200 border border-black overflow-hidden">
              <div
                className="h-full bg-slate-400 transition-all"
                style={{ width: `${Math.min((completedLessons / 1) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Preview Badge: Getting Started */}
          {completedLessons < 5 && (
            <div className="flex items-center justify-between p-2 bg-slate-50 border-2 border-slate-300 relative">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-300 border-2 border-black flex items-center justify-center relative">
                  <Zap className="w-4 h-4 text-slate-600" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Lock className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-700">Getting Started</p>
                  <p className="text-xs text-slate-500">{completedLessons}/5 lessons</p>
                </div>
              </div>
              <div className="w-12 h-1.5 bg-slate-200 border border-black overflow-hidden">
                <div
                  className="h-full bg-slate-400 transition-all"
                  style={{ width: `${Math.min((completedLessons / 5) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      <Link to={createPageUrl('Achievements')}>
        <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
          {overallProgress === 0 ? 'See All Badges' : `View All (${earnedBadges.length})`}
        </Button>
      </Link>
    </div>
  );
}