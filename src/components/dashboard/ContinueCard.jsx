import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Target, Trophy, CheckCircle } from 'lucide-react';
import { curriculumData } from '@/components/curriculum/curriculumData';
import OfflineDownloadManager from '@/components/offline/OfflineDownloadManager';

export default function ContinueCard({ studyProgress, practiceExams, overallProgress }) {
  // Determine next step based on progress
  const getNextStep = () => {
    // If no progress, start with Week 1
    if (overallProgress === 0) {
      return {
        title: "Start Your Journey",
        description: "Begin with Week 1: Foundations & The 'Why' of Food Safety",
        action: "Start Learning",
        link: createPageUrl("WeekDetail?week=1"),
        icon: BookOpen,
        color: "bg-gradient-to-br from-teal-500 to-teal-600",
        progress: 0
      };
    }

    // If curriculum complete, focus on practice exams
    if (overallProgress === 100) {
      const passedExams = practiceExams.filter((e) => e.passed).length;
      if (passedExams === 0) {
        return {
          title: "Time for Practice Exams!",
          description: "You've completed all lessons. Test your knowledge with full practice exams.",
          action: "Take Practice Exam",
          link: createPageUrl("PracticeExams"),
          icon: Trophy,
          color: "bg-gradient-to-br from-green-500 to-emerald-600",
          progress: 100
        };
      } else {
        return {
          title: "Keep Practicing!",
          description: `You've passed ${passedExams} practice exam${passedExams > 1 ? 's' : ''}. Keep refining your skills.`,
          action: "Take Another Exam",
          link: createPageUrl("PracticeExams"),
          icon: CheckCircle,
          color: "bg-gradient-to-br from-amber-500 to-orange-600",
          progress: 100
        };
      }
    }

    // Find current week and next incomplete lesson
    for (let i = 1; i <= 5; i++) {
      const weekData = curriculumData.find((w) => w.week === i);
      if (!weekData) continue;

      const weekLessons = weekData.topics.map((t) => t.id);
      const incompleteLessons = weekLessons.filter(
        (lessonId) => !studyProgress.find((p) => p.lesson_id === lessonId && p.completed)
      );

      if (incompleteLessons.length > 0) {
        // Find the specific lesson
        const nextLesson = weekData.topics.find((t) => t.id === incompleteLessons[0]);
        const weekProgress = (weekLessons.length - incompleteLessons.length) / weekLessons.length * 100;

        return {
          title: `Continue Week ${i}`,
          description: nextLesson ? nextLesson.title : weekData.title,
          action: "Continue Learning",
          link: createPageUrl(`WeekDetail?week=${i}`),
          icon: Target,
          color: "bg-gradient-to-br from-blue-500 to-indigo-600",
          progress: Math.round(weekProgress),
          weekInfo: `${weekLessons.length - incompleteLessons.length} of ${weekLessons.length} lessons complete`
        };
      }
    }

    // Fallback
    return {
      title: "Review Your Progress",
      description: "Great work! Review completed material or take a practice exam.",
      action: "View Dashboard",
      link: createPageUrl("Home"),
      icon: BookOpen,
      color: "bg-gradient-to-br from-purple-500 to-pink-600",
      progress: overallProgress
    };
  };

  const nextStep = getNextStep();
  const Icon = nextStep.icon;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6">

        <OfflineDownloadManager />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6">

        <div className={`${nextStep.color} border-2 sm:border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden`}>
        <div className="bg-gradient-to-r from-[#5956E9] to-[#7C9FF5] text-white p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-black/20 backdrop-blur-sm border border-white/30 sm:border-2 px-2 sm:px-3 py-1 mb-2 sm:mb-3">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wide">Next Step</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 leading-tight">{nextStep.title}</h2>
              <p className="text-white/90 text-sm sm:text-base md:text-lg mb-2 sm:mb-3">{nextStep.description}</p>
              {nextStep.weekInfo &&
                <p className="text-white/80 text-xs sm:text-sm mb-3 sm:mb-4">{nextStep.weekInfo}</p>
                }
              <Link to={nextStep.link}>
                <Button className="bg-white hover:bg-white/90 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold transition-all min-h-10 sm:min-h-11 text-sm sm:text-base px-4 sm:px-6">
                  {nextStep.action}
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="hidden lg:flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-lg flex-shrink-0">
              <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
          </div>
          
          {/* Progress bar */}
          {nextStep.progress > 0 && nextStep.progress < 100 &&
            <div className="mt-3 sm:mt-4">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs text-white/80 font-medium">Overall Progress</span>
                <span className="text-xs text-white/80 font-bold">{nextStep.progress}%</span>
              </div>
              <div className="w-full h-1.5 sm:h-2 bg-black/20 border border-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-500"
                  style={{ width: `${nextStep.progress}%` }} />

              </div>
            </div>
            }
        </div>
      </div>
    </motion.div>
    </>);

}