import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ClipboardList, Clock, Trophy, Target,
  Play, CheckCircle, Award, TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ExamSession from '@/components/exams/ExamSession';
import { getFullExam, getDomainExam, domains } from '@/components/exams/examQuestionsExpanded';

export default function PracticeExams() {
  const [activeExam, setActiveExam] = useState(null);
  const [examType, setExamType] = useState(null);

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
    const questions = type === 'full' ? getFullExam() : getDomainExam(domain);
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

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80" 
            alt="Students studying"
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

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats */}
        {fullExamHistory.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-6 h-6 text-amber-500" />
                <h3 className="font-bold">Best Score</h3>
              </div>
              <p className="text-3xl font-bold text-slate-800">{Math.round(bestScore)}%</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-green-500" />
                <h3 className="font-bold">Pass Rate</h3>
              </div>
              <p className="text-3xl font-bold text-slate-800">{Math.round(passRate)}%</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <ClipboardList className="w-6 h-6 text-[#5B21B6]" />
                <h3 className="font-bold">Attempts</h3>
              </div>
              <p className="text-3xl font-bold text-slate-800">{fullExamHistory.length}</p>
            </motion.div>
          </div>
        )}

        {/* Full Practice Exam */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#5B21B6] border-2 border-black flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Full Practice Exam</h2>
                <p className="text-slate-600">2022 FDA Code & 9th Edition - 40 questions from 90-question pool</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-sky-50 border-2 border-black">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#5B21B6]" />
              <div>
                <p className="text-sm font-bold">Duration</p>
                <p className="text-xs text-slate-600">90 minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-[#5B21B6]" />
              <div>
                <p className="text-sm font-bold">Questions</p>
                <p className="text-xs text-slate-600">40 total</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#5B21B6]" />
              <div>
                <p className="text-sm font-bold">Passing</p>
                <p className="text-xs text-slate-600">75% required</p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => handleStartExam('full')}
            className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
          >
            <Play className="w-5 h-5 mr-2" />
            Start Full Practice Exam
          </Button>
        </motion.div>

        {/* Domain-Specific Practice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-[#5B21B6]" />
            <div>
              <h2 className="text-xl font-bold text-slate-800">Domain-Specific Practice</h2>
              <p className="text-sm text-slate-500">Master each of the 6 ServSafe domains individually</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {domains.map((domain, index) => (
              <motion.div
                key={domain}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <h3 className="text-lg font-bold text-slate-800 mb-3">{domain}</h3>
                <div className="flex items-center gap-2 mb-4 text-sm text-slate-600">
                  <ClipboardList className="w-4 h-4" />
                  <span>10-18 questions</span>
                  <span>•</span>
                  <Clock className="w-4 h-4" />
                  <span>15 minutes</span>
                </div>
                <Button
                  onClick={() => handleStartExam('domain_specific', domain)}
                  className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Practice {domain}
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