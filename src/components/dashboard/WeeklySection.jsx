import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import WeekCard from '@/components/dashboard/WeekCard';
import { curriculumData } from '@/components/curriculum/curriculumData';

export default function WeeklySection({ studyProgress, overallProgress }) {
  const getWeekProgress = (weekNum) => {
    const weekData = curriculumData.find((w) => w.week === weekNum);
    if (!weekData) return 0;
    const weekLessons = weekData.topics.map((t) => t.id);
    const completedWeekLessons = studyProgress.filter(
      (p) => weekLessons.includes(p.lesson_id) && p.completed
    ).length;
    return weekData.topics.length > 0 ? (completedWeekLessons / weekData.topics.length) * 100 : 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}>
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-700 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-800">
            {overallProgress === 0 ? `Start Your ${curriculumData.length}-Week Journey` : overallProgress === 100 ? 'Completed Curriculum' : 'Weekly Modules'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {overallProgress === 0
              ? 'Begin with Week 1 to master food safety basics'
              : overallProgress === 100
              ? 'All weeks complete - review anytime'
              : `Week ${curriculumData.findIndex((w) => getWeekProgress(w.week) < 100) + 1} of ${curriculumData.length} in progress`}
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {curriculumData.map((week, index) => {
          const progress = getWeekProgress(week.week);
          const previousWeekProgress = week.week > 1 ? getWeekProgress(week.week - 1) : 100;
          const isUnlocked = previousWeekProgress >= 50 || week.week === 1;

          return (
            <div key={week.week} className={index === 0 ? 'week-card-0' : ''}>
              <WeekCard
                week={week}
                progress={progress}
                isUnlocked={isUnlocked}
                index={index} />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}