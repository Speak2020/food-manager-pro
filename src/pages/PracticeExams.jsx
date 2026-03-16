import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import PullToRefresh from '@/components/mobile/PullToRefresh';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ClipboardList, Clock, Trophy, Target,
  Play, CheckCircle, Award, TrendingUp, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ExamSession from '@/components/exams/ExamSession';
import { getDomainExam, domains, examTypes, getExamByType } from '@/components/exams/examConfig';
import { PracticeExamSkeleton } from '@/components/ui/skeleton-screens';
import { generateAdaptiveExam, getWeakAreasSummary } from '@/components/exams/AdaptiveExamGenerator';

export default function PracticeExams() {
  const queryClient = useQueryClient();
  const [activeExam, setActiveExam] = useState(null);
  const [examType, setExamType] = useState(null);
  const [examTestType, setExamTestType] = useState('standard');
  const [hasAccess, setHasAccess] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const user = await base44.auth.me();
        const status = user?.subscription_status || user?.data?.subscription_status;
        const plan = user?.subscription_plan || user?.data?.subscription_plan;
        const isPaid = status === 'active' && (plan === 'lifetime' || plan === 'lifetime_basic' || plan === 'monthly');
        
        // Grant full access to admins and paid users
        setHasAccess(isPaid || user?.role === 'admin');
      } catch {
        setHasAccess(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkAccess();
  }, []);

  const { data: examHistory = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list('-created_date', 10)
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const weakAreasSummary = getWeakAreasSummary(quizScores);

  const fullExamHistory = examHistory.filter(e => e.exam_type === 'full');
  const bestScore = fullExamHistory.length > 0 
    ? Math.max(...fullExamHistory.map(e => e.score))
    : null;
  const passRate = fullExamHistory.length > 0
    ? (fullExamHistory.filter(e => e.passed).length / fullExamHistory.length) * 100
    : null;

  const handleStartExam = (type, testTypeOrDomain = null) => {
    let questions;
    let domain = null;
    let testType = 'standard';
    
    if (type === 'full') {
      testType = testTypeOrDomain || 'standard';
      questions = getExamByType(testType);
    } else if (type === 'adaptive') {
      testType = 'adaptive';
      questions = generateAdaptiveExam(quizScores);
    } else {
      domain = testTypeOrDomain;
      questions = getDomainExam(domain);
    }
    
    setActiveExam({ questions, type, domain });
    setExamType(type);
    setExamTestType(testType);
  };

  const handleExamComplete = () => {
    setActiveExam(null);
    setExamType(null);
  };

  if (activeExam) {
    return (
      <ExamSession
        questions={activeExam.questions}
        examType={activeExam.type}
        domain={activeExam.domain}
        onComplete={handleExamComplete}
      />
    );
  }

  if (isLoading) {
    return <PracticeExamSkeleton />;
  }

  if (!hasAccess) {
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
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <ClipboardList className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Practice Exams</h1>
                <p className="text-sm text-slate-500">Mock ServSafe certification tests</p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border-4 border-amber-600 p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-amber-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Lock className="w-8 h-8 text-black" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-amber-900 mb-2">Practice Exams - Premium Feature</h2>
                <p className="text-amber-800 leading-relaxed">
                  Access full 40-question practice exams and domain-specific tests that mirror the real ServSafe Manager certification exam. Track your scores, identify weak areas, and build confidence before test day.
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black p-6 mb-6">
              <h3 className="font-bold text-slate-800 mb-4">What You'll Get:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Full 40-question practice exams</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Domain-specific practice tests</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Instant feedback & explanations</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Unlimited practice attempts</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Score tracking & analytics</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>2022 FDA Code aligned</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-amber-900 font-bold mb-4">
                Get lifetime access for just $27!
              </p>
              <Link to={createPageUrl('Pricing')}>
                <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6">
                  Get Access Now
                  <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--celestial-gray))]">
      <header className="bg-white border-b-2 sm:border-b-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80" 
            alt="Students studying"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-3 sm:mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ClipboardList className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-800">Practice Exams</h1>
              <p className="text-xs sm:text-sm text-slate-500">Mock ServSafe certification tests</p>
            </div>
          </div>
        </div>
      </header>

      <PullToRefresh onRefresh={() => queryClient.invalidateQueries({ queryKey: ['practiceExams'] })}>
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Stats */}
        {fullExamHistory.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
                <h3 className="font-bold text-sm sm:text-base">Best Score</h3>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-800">{Math.round(bestScore)}%</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                <h3 className="font-bold text-sm sm:text-base">Pass Rate</h3>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-800">{Math.round(passRate)}%</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                <ClipboardList className="w-5 h-5 sm:w-6 sm:h-6 text-[#5B21B6]" />
                <h3 className="font-bold text-sm sm:text-base">Attempts</h3>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-800">{fullExamHistory.length}</p>
            </motion.div>
          </div>
        )}


        {/* Adaptive Exam - Personalized */}
        {weakAreasSummary.hasData && weakAreasSummary.weakAreas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-br from-amber-50 to-orange-50 border-4 border-amber-500 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-amber-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Target className="w-6 h-6 text-black" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-amber-900 mb-1">📊 Personalized Practice Exam</h2>
                <p className="text-sm text-amber-800">
                  {weakAreasSummary.message} - 60% questions from your weak domains, 40% comprehensive coverage
                </p>
              </div>
            </div>

            <div className="bg-white border-2 border-black p-4 mb-4">
              <p className="text-sm font-bold text-slate-800 mb-2">Focusing on your weak areas:</p>
              <div className="flex flex-wrap gap-2">
                {weakAreasSummary.weakAreas.map((area, idx) => (
                  <div key={idx} className="bg-red-100 border-2 border-red-300 px-3 py-1 text-sm">
                    <span className="font-bold">{area.domain}</span>
                    <span className="text-red-600 ml-2">({area.score}%)</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={() => handleStartExam('adaptive')}
              className="w-full bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Personalized Exam (40 Questions)
            </Button>
          </motion.div>
        )}

        {/* Practice Exam Options */}
        <div className="flex items-start gap-2 sm:gap-3 mb-4 sm:mb-6">
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#5B21B6] flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">Standard Practice Exams</h2>
            <p className="text-xs sm:text-sm text-slate-500">Choose your test format - 200+ total questions available</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {examTypes.map((type, index) => {
            const colorMap = {
              sky: { bg: 'from-sky-400 to-blue-500', button: 'bg-sky-400 hover:bg-sky-500' },
              purple: { bg: 'from-[#2E0854] to-[#5B21B6]', button: 'bg-[#5B21B6] hover:bg-[#4C1D95]' },
              indigo: { bg: 'from-indigo-500 to-purple-600', button: 'bg-indigo-500 hover:bg-indigo-600' },
              green: { bg: 'from-green-500 to-emerald-600', button: 'bg-green-500 hover:bg-green-600' },
              amber: { bg: 'from-amber-400 to-orange-500', button: 'bg-amber-400 hover:bg-amber-500' }
            };

            return (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all ${type.isSimulation ? 'md:col-span-2' : ''}`}
              >
                <div className={`bg-gradient-to-r ${colorMap[type.color].bg} p-4 border-b-4 border-black flex items-center justify-between`}>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{type.name}</h3>
                    <p className="text-sm text-white/90">{type.questionCount} Questions</p>
                  </div>
                  {type.isSimulation && (
                    <span className="bg-amber-400 text-black text-xs font-bold px-3 py-1 border-2 border-black animate-pulse">
                      ⭐ MOST REALISTIC
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-sm text-slate-600 mb-4">{type.description}</p>
                  
                  <div className="flex items-center gap-2 mb-4 text-xs text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>{type.questionCount === 40 ? '90 min' : type.questionCount === 80 ? '2.5 hours' : '4 hours'}</span>
                    <span>•</span>
                    <Target className="w-4 h-4" />
                    <span>75% to pass</span>
                  </div>

                  <Button
                    onClick={() => handleStartExam('full', type.id)}
                    className={`w-full ${colorMap[type.color].button} text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold`}
                    size="sm"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Exam
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Domain-Specific Practice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-start gap-2 sm:gap-3 mb-4 sm:mb-6">
            <Target className="w-5 h-5 sm:w-6 sm:h-6 text-[#5B21B6] flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-800">Domain-Specific Practice</h2>
              <p className="text-xs sm:text-sm text-slate-500">Master each of the 6 ServSafe domains individually</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {domains.map((domain, index) => (
              <motion.div
                key={domain}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-2 sm:mb-3 leading-tight">{domain}</h3>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 text-xs sm:text-sm text-slate-600">
                  <ClipboardList className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>10-18 questions</span>
                  <span>•</span>
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>15 min</span>
                </div>
                <Button
                  onClick={() => handleStartExam('domain_specific', domain)}
                  className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-sm leading-tight py-3 h-auto whitespace-normal"
                >
                  <Play className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="break-words">Practice {domain}</span>
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Attempts */}
        {examHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <h3 className="text-lg font-bold mb-4">Recent Attempts</h3>
            <div className="space-y-3">
              {examHistory.slice(0, 5).map((exam, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 border-2 border-gray-300"
                >
                  <div className="flex items-center gap-3">
                    {exam.passed ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <ClipboardList className="w-5 h-5 text-slate-400" />
                    )}
                    <div>
                      <p className="font-bold text-sm">
                        {exam.exam_type === 'full' ? 'Full Exam' : `${exam.domain} Practice`}
                      </p>
                      <p className="text-xs text-slate-500">
                        {exam.correct_answers}/{exam.total_questions} correct
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${exam.passed ? 'text-green-600' : 'text-red-600'}`}>
                      {Math.round(exam.score)}%
                    </p>
                    <p className="text-xs text-slate-500">
                      {exam.passed ? 'Passed' : 'Failed'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
      </PullToRefresh>
    </div>
  );
}