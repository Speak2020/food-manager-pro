import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  Target, TrendingUp, Zap, BookOpen, Brain, AlertCircle,
  CheckCircle, ArrowRight, Clock, Award, Lightbulb, ChevronRight,
  BarChart3, ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { curriculumData } from '@/components/curriculum/curriculumData';
import PersonalizedRecommendations from '@/components/study/PersonalizedRecommendations';

export default function StudyPath() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const hasPersistedRef = useRef(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        navigate(createPageUrl('Landing'));
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  useEffect(() => {
    if (studyProgress.length === 0 && quizScores.length === 0 && practiceExams.length === 0) {
      return;
    }

    // Analyze user performance
    const analyzePerformance = () => {
      const completedLessons = studyProgress.filter(p => p.completed).length;
      const totalLessons = curriculumData.reduce((sum, w) => sum + w.topics.length, 0);
      const overallProgress = (completedLessons / totalLessons) * 100;

      // Calculate average quiz score by week
      const weekScores = {};
      quizScores.forEach(q => {
        if (!weekScores[q.week_number]) {
          weekScores[q.week_number] = [];
        }
        weekScores[q.week_number].push(q.score);
      });

      const weakWeeks = [];
      const strongWeeks = [];
      Object.entries(weekScores).forEach(([week, scores]) => {
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        if (avg < 75) {
          weakWeeks.push({ week: parseInt(week), avg });
        } else if (avg >= 90) {
          strongWeeks.push({ week: parseInt(week), avg });
        }
      });

      // Analyze practice exam performance
      const examAnalysis = {
        totalAttempts: practiceExams.length,
        averageScore: practiceExams.length > 0
          ? practiceExams.reduce((sum, e) => sum + e.score, 0) / practiceExams.length
          : 0,
        passRate: practiceExams.length > 0
          ? (practiceExams.filter(e => e.passed).length / practiceExams.length) * 100
          : 0,
        bestScore: practiceExams.length > 0 ? Math.max(...practiceExams.map(e => e.score)) : 0
      };

      // Determine study pace
      let studyPace = 'moderate';
      const daysActive = studyProgress.length > 0
        ? Math.ceil((new Date() - new Date(studyProgress[0].created_date)) / (1000 * 60 * 60 * 24))
        : 1;
      const lessonsPerDay = completedLessons / daysActive;

      if (lessonsPerDay >= 2 && examAnalysis.averageScore >= 85) {
        studyPace = 'advanced';
      } else if (lessonsPerDay >= 1.5 || examAnalysis.averageScore >= 80) {
        studyPace = 'fast';
      } else if (lessonsPerDay < 0.5 || examAnalysis.averageScore < 70) {
        studyPace = 'slow';
      }

      // Find next recommended lesson
      const completedLessonIds = studyProgress.filter(p => p.completed).map(p => p.lesson_id);
      let nextLesson = null;
      let recommendedWeek = 1;

      // Prioritize weak weeks
      if (weakWeeks.length > 0) {
        const weakestWeek = weakWeeks.sort((a, b) => a.avg - b.avg)[0];
        recommendedWeek = weakestWeek.week;
        const weekData = curriculumData.find(w => w.week === weakestWeek.week);
        if (weekData) {
          nextLesson = weekData.topics.find(t => !completedLessonIds.includes(t.id)) || weekData.topics[0];
        }
      }

      // If no weak weeks, find first incomplete lesson
      if (!nextLesson) {
        for (const week of curriculumData) {
          const incompleteLessons = week.topics.filter(t => !completedLessonIds.includes(t.id));
          if (incompleteLessons.length > 0) {
            recommendedWeek = week.week;
            nextLesson = incompleteLessons[0];
            break;
          }
        }
      }

      // Identify weak areas from exam
      const weakAreas = [];
      const strengths = [];
      
      if (weakWeeks.length > 0) {
        weakWeeks.forEach(w => {
          const weekData = curriculumData.find(week => week.week === w.week);
          if (weekData) weakAreas.push(weekData.title);
        });
      }

      if (strongWeeks.length > 0) {
        strongWeeks.forEach(w => {
          const weekData = curriculumData.find(week => week.week === w.week);
          if (weekData) strengths.push(weekData.title);
        });
      }

      // Calculate estimated days to ready
      const remainingLessons = totalLessons - completedLessons;
      const estimatedDays = Math.ceil(remainingLessons / Math.max(lessonsPerDay, 0.5));

      // Determine next milestone
      let nextMilestone = 'Complete Week 1';
      if (overallProgress === 0) {
        nextMilestone = 'Start your first lesson';
      } else if (overallProgress < 20) {
        nextMilestone = 'Complete Week 1';
      } else if (overallProgress < 40) {
        nextMilestone = 'Master Week 2 Hygiene Standards';
      } else if (overallProgress < 60) {
        nextMilestone = 'Complete Week 3 Flow of Food';
      } else if (overallProgress < 80) {
        nextMilestone = 'Finish Week 4 Cooking Temps';
      } else if (overallProgress < 100) {
        nextMilestone = 'Complete Week 5 Operations';
      } else if (examAnalysis.bestScore < 75) {
        nextMilestone = 'Pass a practice exam (75%+)';
      } else {
        nextMilestone = 'You\'re exam-ready! 🎉';
      }

      return {
        overallProgress,
        studyPace,
        recommendedWeek,
        nextLesson,
        weakAreas,
        strengths,
        examAnalysis,
        estimatedDays,
        nextMilestone,
        completedLessons,
        totalLessons
      };
    };

    const result = analyzePerformance();
    setAnalysis(result);

    // Persist the generated study path to the StudyPath entity (upsert)
    if (result && !hasPersistedRef.current) {
      hasPersistedRef.current = true;
      (async () => {
        try {
          const existing = await base44.entities.StudyPath.list();
          const payload = {
            study_pace: result.studyPace,
            recommended_week: result.recommendedWeek,
            recommended_lessons: result.nextLesson ? [result.nextLesson.id] : [],
            weak_areas: result.weakAreas,
            strengths: result.strengths,
            next_milestone: result.nextMilestone,
            estimated_days_to_ready: result.estimatedDays
          };
          if (existing.length > 0) {
            await base44.entities.StudyPath.update(existing[0].id, payload);
          } else {
            await base44.entities.StudyPath.create(payload);
          }
          queryClient.invalidateQueries({ queryKey: ['studyPath'] });
        } catch (e) {
          console.error('Failed to persist study path:', e);
        }
      })();
    }
  }, [studyProgress, quizScores, practiceExams, queryClient]);

  const paceConfig = {
    slow: {
      label: 'Building Foundation',
      color: 'bg-sky-400',
      icon: Clock,
      advice: 'Take your time to master each concept. Quality over speed!'
    },
    moderate: {
      label: 'Steady Progress',
      color: 'bg-teal-400',
      icon: TrendingUp,
      advice: 'You\'re on track! Keep up the consistent study routine.'
    },
    fast: {
      label: 'Rapid Learner',
      color: 'bg-amber-400',
      icon: Zap,
      advice: 'Great pace! Consider tackling practice exams soon.'
    },
    advanced: {
      label: 'Accelerated Path',
      color: 'bg-green-500',
      icon: Award,
      advice: 'Exceptional progress! Focus on practice exams and weak areas.'
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-sky-100">
        <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-800">Your Study Path</h1>
                <p className="text-xs text-slate-500">Personalized learning recommendations</p>
              </div>
            </div>
            <Button
              onClick={() => navigate(createPageUrl('Home'))}
              variant="outline"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-white border-4 border-black p-12 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Target className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Start Your Journey</h2>
            <p className="text-slate-600 mb-6">
              Complete some lessons and quizzes to generate your personalized study path!
            </p>
            <Link to={createPageUrl('WeekDetail?week=1')}>
              <Button className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <BookOpen className="w-4 h-4 mr-2" />
                Start Week 1
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const paceInfo = paceConfig[analysis.studyPace];
  const PaceIcon = paceInfo.icon;

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">Your Study Path</h1>
              <p className="text-xs text-slate-500">Personalized learning recommendations</p>
            </div>
          </div>
          <Button
            onClick={() => navigate(createPageUrl('Home'))}
            variant="outline"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Personalized Recommendations Based on Exams */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <PersonalizedRecommendations 
            practiceExams={practiceExams}
            studyProgress={studyProgress}
          />
        </motion.div>

        {/* Study Pace Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`${paceInfo.color} border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center">
              <PaceIcon className="w-8 h-8 text-black" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-black mb-1">{paceInfo.label}</h2>
              <p className="text-black/80">{paceInfo.advice}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-black">{Math.round(analysis.overallProgress)}%</div>
              <p className="text-xs text-black/80">Complete</p>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Recommended Lesson */}
          {analysis.nextLesson && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Next Recommended</h3>
              </div>
              <div className="bg-white/10 border-2 border-white/20 p-4 mb-4">
                <p className="text-sm text-purple-200 mb-1">Week {analysis.recommendedWeek}</p>
                <h4 className="text-lg font-bold mb-2">{analysis.nextLesson.title}</h4>
                <p className="text-sm text-purple-100">{analysis.nextLesson.description}</p>
              </div>
              <Link to={createPageUrl(`WeekDetail?week=${analysis.recommendedWeek}`)}>
                <Button className="w-full bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  Start Lesson
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          )}

          {/* Next Milestone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-amber-600" />
              <h3 className="text-xl font-bold text-slate-800">Next Milestone</h3>
            </div>
            <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-4">
              <p className="text-lg font-bold text-slate-800 mb-2">{analysis.nextMilestone}</p>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4" />
                <span>Est. {analysis.estimatedDays} days to exam-ready</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200">
                <span className="text-slate-700">Lessons Completed</span>
                <span className="font-bold">{analysis.completedLessons}/{analysis.totalLessons}</span>
              </div>
              {analysis.examAnalysis.totalAttempts > 0 && (
                <div className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200">
                  <span className="text-slate-700">Exam Average</span>
                  <span className="font-bold">{Math.round(analysis.examAnalysis.averageScore)}%</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Performance Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-6 h-6 text-[#2E0854]" />
            <h3 className="text-xl font-bold text-slate-800">Performance Analysis</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Weak Areas */}
            <div>
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Areas to Strengthen
              </h4>
              {analysis.weakAreas.length > 0 ? (
                <div className="space-y-2">
                  {analysis.weakAreas.map((area, idx) => (
                    <div key={idx} className="bg-orange-50 border-2 border-orange-200 p-3">
                      <p className="text-sm font-medium text-slate-800">{area}</p>
                      <p className="text-xs text-slate-600 mt-1">Review and practice this topic</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-green-50 border-2 border-green-200 p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-bold text-green-800">No weak areas identified!</p>
                  <p className="text-xs text-green-600">Keep up the excellent work</p>
                </div>
              )}
            </div>

            {/* Strengths */}
            <div>
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Your Strengths
              </h4>
              {analysis.strengths.length > 0 ? (
                <div className="space-y-2">
                  {analysis.strengths.map((strength, idx) => (
                    <div key={idx} className="bg-green-50 border-2 border-green-200 p-3">
                      <p className="text-sm font-medium text-slate-800">{strength}</p>
                      <p className="text-xs text-slate-600 mt-1">Excellent understanding!</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 border-2 border-slate-200 p-4 text-center">
                  <Lightbulb className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-600">Complete more quizzes to identify strengths</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Practice Exam Stats */}
        {analysis.examAnalysis.totalAttempts > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-6 h-6 text-[#2E0854]" />
              <h3 className="text-xl font-bold text-slate-800">Practice Exam Performance</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 border-2 border-slate-200 p-4 text-center">
                <p className="text-3xl font-bold text-slate-800">{analysis.examAnalysis.totalAttempts}</p>
                <p className="text-sm text-slate-600 mt-1">Attempts</p>
              </div>
              <div className="bg-sky-50 border-2 border-sky-200 p-4 text-center">
                <p className="text-3xl font-bold text-sky-600">{Math.round(analysis.examAnalysis.averageScore)}%</p>
                <p className="text-sm text-slate-600 mt-1">Average Score</p>
              </div>
              <div className="bg-green-50 border-2 border-green-200 p-4 text-center">
                <p className="text-3xl font-bold text-green-600">{Math.round(analysis.examAnalysis.passRate)}%</p>
                <p className="text-sm text-slate-600 mt-1">Pass Rate</p>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 p-4 text-center">
                <p className="text-3xl font-bold text-amber-600">{Math.round(analysis.examAnalysis.bestScore)}%</p>
                <p className="text-sm text-slate-600 mt-1">Best Score</p>
              </div>
            </div>

            {analysis.examAnalysis.bestScore >= 75 ? (
              <div className="mt-4 bg-green-50 border-2 border-green-300 p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-green-800">You're Exam-Ready! 🎉</p>
                  <p className="text-sm text-green-700 mt-1">
                    You're scoring above the 75% passing threshold. Consider scheduling your official exam!
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 bg-sky-50 border-2 border-sky-300 p-4 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sky-800">Keep Practicing</p>
                  <p className="text-sm text-sky-700 mt-1">
                    Aim for consistent 75%+ scores on practice exams before scheduling your official test.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <Link to={createPageUrl('PracticeExams')} className="block">
            <div className="bg-white border-4 border-black p-4 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <Brain className="w-8 h-8 text-[#2E0854] mb-2" />
              <h4 className="font-bold text-slate-800 mb-1">Take Practice Exam</h4>
              <p className="text-sm text-slate-600">Test your knowledge</p>
            </div>
          </Link>

          <Link to={createPageUrl('Flashcards')} className="block">
            <div className="bg-white border-4 border-black p-4 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <BookOpen className="w-8 h-8 text-[#2E0854] mb-2" />
              <h4 className="font-bold text-slate-800 mb-1">Study Flashcards</h4>
              <p className="text-sm text-slate-600">Quick review session</p>
            </div>
          </Link>

          <Link to={createPageUrl('Home')} className="block">
            <div className="bg-white border-4 border-black p-4 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <ChevronRight className="w-8 h-8 text-[#2E0854] mb-2" />
              <h4 className="font-bold text-slate-800 mb-1">Continue Curriculum</h4>
              <p className="text-sm text-slate-600">Back to lessons</p>
            </div>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}