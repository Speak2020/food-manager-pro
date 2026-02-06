import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ClipboardList, Clock, Trophy, Target,
  Play, CheckCircle, Award, TrendingUp, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ExamSession from '@/components/exams/ExamSession';
import { getFullExam, getDomainExam, domains } from '@/components/exams/examQuestionsExpanded';
import { PracticeExamSkeleton } from '@/components/ui/skeleton-screens';

export default function PracticeExams() {
  const [activeExam, setActiveExam] = useState(null);
  const [examType, setExamType] = useState(null);
  const [hasAccess, setHasAccess] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isTrial, setIsTrial] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const user = await base44.auth.me();
        const status = user?.subscription_status || user?.data?.subscription_status;
        const plan = user?.subscription_plan || user?.data?.subscription_plan;
        const isPaid = status === 'active' && (plan === 'lifetime' || plan === 'lifetime_basic' || plan === 'monthly');
        const isTrialUser = status === 'trial';
        
        // Grant full access to admins
        setHasAccess(isPaid || user?.role === 'admin');
        setIsTrial(isTrialUser && user?.role !== 'admin');
        
        // Count how many full exams the user has taken
        if (isTrialUser) {
          const exams = await base44.entities.PracticeExam.filter({ exam_type: 'full' });
          setAttemptsUsed(exams.length);
        }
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

  const fullExamHistory = examHistory.filter(e => e.exam_type === 'full');
  const bestScore = fullExamHistory.length > 0 
    ? Math.max(...fullExamHistory.map(e => e.score))
    : null;
  const passRate = fullExamHistory.length > 0
    ? (fullExamHistory.filter(e => e.passed).length / fullExamHistory.length) * 100
    : null;

  const handleStartExam = (type, domain = null) => {
    let questions = type === 'full' ? getFullExam() : getDomainExam(domain);
    
    // Randomize question order
    questions = questions
      .map(q => ({ ...q, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ sort, ...q }) => q);
    
    setActiveExam({ questions, type, domain });
    setExamType(type);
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

  // Show upgrade prompt if trial user has used both attempts
  if (isTrial && attemptsUsed >= 2) {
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
            className="bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-green-600 p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-green-500 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-green-900 mb-2">You've Used Your 2 Free Practice Exams!</h2>
                <p className="text-green-800 leading-relaxed">
                  Great job testing the waters! You've completed your 2 free practice exam attempts. Ready to unlock unlimited practice exams and maximize your chances of passing?
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black p-6 mb-6">
              <h3 className="font-bold text-slate-800 mb-4">Upgrade to Get:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Unlimited</strong> full practice exams</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Domain-specific practice tests</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Detailed score analytics</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>AI Tutor with unlimited questions</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>All 5 weeks of curriculum</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Certificate generator</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-green-900 font-bold mb-2 text-lg">
                🎉 Special Offer: Upgrade Now & Save
              </p>
              <p className="text-green-800 mb-4">
                Join thousands who passed on their first try with unlimited practice
              </p>
              <Link to={createPageUrl('Pricing')}>
                <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6">
                  View Pricing Plans
                  <Trophy className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Show their scores */}
          {examHistory.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <h3 className="text-lg font-bold mb-4">Your Trial Exam Results</h3>
              <div className="space-y-3">
                {examHistory.filter(e => e.exam_type === 'full').slice(0, 2).map((exam, index) => (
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
                        <p className="font-bold text-sm">Practice Exam #{index + 1}</p>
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
                        {exam.passed ? 'Passed' : 'Keep practicing!'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    );
  }

  if (!hasAccess && !isTrial) {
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
                Start your free trial to get 2 practice exam attempts!
              </p>
              <Link to={createPageUrl('Pricing')}>
                <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6">
                  Start Free Trial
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
    <div className="min-h-screen bg-sky-100">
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

        {/* Trial Banner */}
        {isTrial && attemptsUsed < 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-sky-400 to-blue-500 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-[#5B21B6]" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">
                    🎉 Trial: {2 - attemptsUsed} Free Practice Exam{2 - attemptsUsed === 1 ? '' : 's'} Remaining
                  </p>
                  <p className="text-white/90 text-sm">
                    Upgrade anytime for unlimited attempts + AI Tutor access
                  </p>
                </div>
              </div>
              <Link to={createPageUrl('Pricing')}>
                <Button variant="outline" className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
                  View Plans
                </Button>
              </Link>
            </div>
          </motion.div>
        )}

        {/* Full Practice Exam */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 md:p-8 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4 sm:mb-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#5B21B6] border-2 border-black flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight mb-1 sm:mb-2">Full Practice Exam</h2>
                <p className="text-slate-600 text-sm sm:text-base">✓ 9th Edition ServSafe & 2022 FDA Food Code - 40 questions from 90-question pool</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6 p-3 sm:p-4 bg-sky-50 border-2 border-black">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B21B6]" />
              <div>
                <p className="text-xs sm:text-sm font-bold">Duration</p>
                <p className="text-xs text-slate-600">90 minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B21B6]" />
              <div>
                <p className="text-xs sm:text-sm font-bold">Questions</p>
                <p className="text-xs text-slate-600">40 total</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B21B6]" />
              <div>
                <p className="text-xs sm:text-sm font-bold">Passing</p>
                <p className="text-xs text-slate-600">75% required</p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => handleStartExam('full')}
            className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-base sm:text-lg py-4 sm:py-6 min-h-12 sm:min-h-14"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Start Full Practice Exam
          </Button>
        </motion.div>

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
    </div>
  );
}