import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ExamReadinessScore({
  lessonsCompleted,
  totalLessons,
  cardsMastered,
  totalCards,
  practiceExams,
  currentStreak
}) {
  // Calculate component scores (0-100)
  const curriculumScore = totalLessons > 0 ? lessonsCompleted / totalLessons * 100 : 0;
  const baseFlashcardScore = totalCards > 0 ? cardsMastered / totalCards * 100 : 0;
  // Add +1% for every 10 cards mastered (bonus incentive)
  const flashcardBonus = Math.floor(cardsMastered / 10);
  const flashcardScore = Math.min(baseFlashcardScore + flashcardBonus, 100);

  // Practice exam score - average of passing exams, or 0 if none passed
  const passingExams = practiceExams.filter((e) => e.passed && e.exam_type === 'full');
  const examScore = passingExams.length > 0 ?
  passingExams.reduce((sum, e) => sum + e.score, 0) / passingExams.length :
  0;

  // Streak score - maxes at 100% at 7+ days
  const streakScore = Math.min(currentStreak / 7 * 100, 100);

  // Weighted overall readiness (40% curriculum, 35% exams, 15% flashcards, 10% consistency)
  // Cap at 100% and round to avoid floating-point precision errors (e.g., 84.999999%)
  const overallReadiness = Math.min(100, Math.round(
    curriculumScore * 0.4 +
    examScore * 0.35 +
    flashcardScore * 0.15 +
    streakScore * 0.1
  ));

  // Determine readiness level
  const getReadinessLevel = (score) => {
    if (score >= 80) return { label: 'Exam Ready!', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-600' };
    if (score >= 60) return { label: 'Almost There', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-600' };
    return { label: 'Keep Studying', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-600' };
  };

  const readinessLevel = getReadinessLevel(overallReadiness);

  // Get next action recommendation
  const getNextAction = () => {
    if (curriculumScore < 80) return { text: 'Complete more lessons', link: createPageUrl('Home') };
    if (examScore < 75) return { text: 'Practice exams until passing', link: createPageUrl('PracticeExams') };
    if (flashcardScore < 70) return { text: 'Master more flashcards', link: createPageUrl('Flashcards') };
    if (currentStreak < 7) return { text: 'Study daily for consistency', link: createPageUrl('Home') };
    return { text: 'Schedule your certification exam!', link: createPageUrl('ScheduleExam') };
  };

  const nextAction = getNextAction();

  const factors = [
  {
    label: 'Curriculum Progress',
    score: Math.round(curriculumScore),
    weight: '40%',
    detail: `${lessonsCompleted}/${totalLessons} lessons`
  },
  {
    label: 'Practice Exam Performance',
    score: Math.round(examScore),
    weight: '35%',
    detail: passingExams.length > 0 ? `${passingExams.length} passing exam${passingExams.length === 1 ? '' : 's'}` : 'No passing exams yet'
  },
  {
    label: 'Flashcard Mastery',
    score: Math.round(flashcardScore),
    weight: '15%',
    detail: `${cardsMastered}/${totalCards} cards${flashcardBonus > 0 ? ` (+${flashcardBonus}% bonus)` : ''}`
  },
  {
    label: 'Study Consistency',
    score: Math.round(streakScore),
    weight: '10%',
    detail: `${currentStreak}-day streak`
  }];


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${readinessLevel.bg} border-4 ${readinessLevel.border} overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}>

      {/* Header */}
      <div className="bg-slate-200 p-6 border-b-4 border-black">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 ${readinessLevel.bg} border-2 border-black flex items-center justify-center`}>
              <Target className={`w-6 h-6 ${readinessLevel.color}`} />
            </div>
            <div className="max-w-full">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 break-words">Exam Readiness Score</h3>
              <p className="text-xs sm:text-sm text-slate-600 break-words">Your predicted chance of passing the ServSafe exam</p>
            </div>
          </div>
        </div>

        {/* Main Score */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-slate-200" />

              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - overallReadiness / 100)}`}
                className={overallReadiness >= 80 ? 'text-green-500' : overallReadiness >= 60 ? 'text-amber-500' : 'text-slate-500'}
                strokeLinecap="round" />

            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-slate-800">{overallReadiness}%</span>
              <span className="text-xs text-slate-500">Ready</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className={`inline-flex items-center gap-2 ${readinessLevel.bg} border-2 border-black px-3 sm:px-4 py-2 mb-3 max-w-full`}>
              {overallReadiness >= 80 ?
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" /> :

              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 flex-shrink-0" />
              }
              <span className={`font-bold text-sm sm:text-base ${readinessLevel.color} break-words`}>{readinessLevel.label}</span>
            </div>
            
            <p className="text-sm sm:text-base text-slate-700 mb-3 break-words">
              {overallReadiness >= 80 ?
              "You're ready to ace the ServSafe Manager exam! Your preparation is strong across all areas." :
              overallReadiness >= 60 ?
              "You're close! Focus on the areas below to boost your readiness before the exam." :
              "Keep going! You're building a solid foundation. Complete more training to increase your chances."}
            </p>

            <Link to={nextAction.link}>
              <Button className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-xs sm:text-sm w-full sm:w-auto">
                <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                <span className="break-words">Next: {nextAction.text}</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="bg-slate-50 p-6 space-y-4">
        <h4 className="font-bold text-slate-800 mb-3">Score Breakdown</h4>
        {factors.map((factor, index) =>
        <div key={index}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-medium text-slate-700 break-words">{factor.label}</span>
                <span className="text-xs text-slate-500">({factor.weight})</span>
              </div>
              <div className="text-left sm:text-right flex-shrink-0">
                <span className={`text-sm font-bold ${factor.score >= 75 ? 'text-green-600' : 'text-slate-600'}`}>
                  {factor.score}%
                </span>
                <span className="text-xs text-slate-500 ml-2 break-words">{factor.detail}</span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-200 border border-black">
              <div
              className={`h-full ${factor.score >= 75 ? 'bg-green-500' : 'bg-slate-400'} transition-all duration-500`}
              style={{ width: `${factor.score}%` }} />

            </div>
          </div>
        )}
      </div>

      {/* Tip */}
      {overallReadiness < 80 &&
      <div className="bg-white border-t-4 border-black p-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-800 mb-1">Pro Tip</p>
              <p className="text-xs text-slate-600">
                Students with 80%+ readiness scores have a 94% pass rate on first attempt. Aim to score at least 75% in each category before scheduling your exam.
              </p>
            </div>
          </div>
        </div>
      }
    </motion.div>);

}