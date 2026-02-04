import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { awardPointsSafely } from '@/components/gamification/pointsService';
import { 
  Clock, AlertTriangle, CheckCircle, XCircle, 
  ChevronRight, ChevronLeft, Trophy, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import confetti from 'canvas-confetti';
import ExamAnalysis from './ExamAnalysis';

export default function ExamSession({ questions, examType, domain, onComplete }) {
  const queryClient = useQueryClient();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(examType === 'full' ? 5400 : 900); // 90 or 15 min
  const [showResults, setShowResults] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [examStartTime] = useState(Date.now());

  const saveExamMutation = useMutation({
    mutationFn: async (data) => {
      const { createWithOfflineSupport } = await import('@/components/utils/offlineSync');
      return createWithOfflineSupport('PracticeExam', data);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['practiceExams'] })
  });

  useEffect(() => {
    // Track exam start
    base44.entities.AnalyticsEvent.create({
      event_type: 'practice_exam_started',
      metadata: { exam_type: examType, domain: domain || null }
    }).catch(e => console.error('Failed to track:', e));

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleSubmit = async () => {
    const correctCount = questions.filter(q => answers[q.id] === q.correct).length;
    const score = (correctCount / questions.length) * 100;
    const timeTaken = Math.floor((Date.now() - examStartTime) / 1000);
    const passed = score >= 75;

    const examResult = await saveExamMutation.mutateAsync({
      exam_type: examType,
      domain: domain || null,
      score,
      total_questions: questions.length,
      correct_answers: correctCount,
      time_taken_seconds: timeTaken,
      passed
    });

    // Award points if passed (use exam ID for uniqueness)
    if (passed && examResult?.id) {
      await awardPointsSafely('exam_passed', examResult.id);
    }

    // Track exam completion
    await base44.entities.AnalyticsEvent.create({
      event_type: passed ? 'practice_exam_passed' : 'practice_exam_completed',
      metadata: { 
        exam_type: examType, 
        domain: domain || null,
        score,
        passed,
        time_taken_seconds: timeTaken
      }
    }).catch(e => console.error('Failed to track:', e));

    setShowResults(true);

    if (passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  if (showAnalysis) {
    return (
      <div className="min-h-screen bg-sky-100 py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-6">
            <h1 className="text-3xl font-bold mb-2">Detailed Exam Analysis</h1>
            <p className="text-slate-600">Review your performance by domain and identify areas for improvement</p>
          </div>
          <ExamAnalysis
            questions={questions}
            answers={answers}
            onRetry={() => {
              setShowAnalysis(false);
              setShowResults(false);
              setCurrentQuestion(0);
              setAnswers({});
              setTimeRemaining(examType === 'full' ? 5400 : 900);
            }}
            onExit={onComplete}
          />
        </div>
      </div>
    );
  }

  if (showResults) {
    const correctCount = questions.filter(q => answers[q.id] === q.correct).length;
    const score = (correctCount / questions.length) * 100;
    const passed = score >= 75;

    return (
      <div className="min-h-screen bg-sky-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${
              passed ? 'bg-green-400' : 'bg-white'
            }`}
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-white border-2 border-black flex items-center justify-center">
                {passed ? (
                  <Trophy className="w-10 h-10 text-green-600" />
                ) : (
                  <XCircle className="w-10 h-10 text-red-600" />
                )}
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {passed ? 'Congratulations! You Passed!' : 'Not Quite There'}
              </h2>
              <p className="text-lg">
                {passed 
                  ? 'You scored above the 75% passing threshold!' 
                  : 'Keep studying and try again. You can do this!'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white border-2 border-black p-4 text-center">
                <p className="text-sm font-bold mb-1">Score</p>
                <p className="text-3xl font-bold">{Math.round(score)}%</p>
              </div>
              <div className="bg-white border-2 border-black p-4 text-center">
                <p className="text-sm font-bold mb-1">Correct</p>
                <p className="text-3xl font-bold">{correctCount}/{questions.length}</p>
              </div>
              <div className="bg-white border-2 border-black p-4 text-center">
                <p className="text-sm font-bold mb-1">Status</p>
                <p className={`text-xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                  {passed ? 'PASS' : 'FAIL'}
                </p>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="bg-white border-4 border-black p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Detailed Review</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {questions.map((q, index) => {
                  const userAnswer = answers[q.id];
                  const isCorrect = userAnswer === q.correct;
                  
                  return (
                    <div key={q.id} className="p-4 bg-gray-50 border-2 border-gray-300">
                      <div className="flex items-start gap-3 mb-2">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                        )}
                        <div className="flex-1">
                          <p className="font-bold text-sm mb-2">Q{index + 1}: {q.question}</p>
                          <p className="text-sm text-slate-600 mb-2">
                            <span className="font-bold">Your answer: </span>
                            {userAnswer !== undefined ? q.options[userAnswer] : 'Not answered'}
                          </p>
                          {!isCorrect && (
                            <>
                              <p className="text-sm text-green-700 mb-2">
                                <span className="font-bold">Correct answer: </span>
                                {q.options[q.correct]}
                              </p>
                              <p className="text-sm text-slate-600 italic">
                                {q.explanation}
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => setShowAnalysis(true)}
                className="flex-1 bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                View Detailed Analysis
              </Button>
              <Button
                onClick={onComplete}
                variant="outline"
                className="flex-1 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
              >
                Back to Practice Exams
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-sky-100">
      {/* Timer & Progress Header */}
      <div className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#5B21B6]" />
              <span className={`font-bold text-lg ${timeRemaining < 300 ? 'text-red-600' : 'text-slate-800'}`}>
                {formatTime(timeRemaining)}
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">
                Question {currentQuestion + 1} of {questions.length}
              </p>
              <p className="text-xs text-slate-500">
                {answeredCount} answered
              </p>
            </div>
          </div>
          <div className="w-full h-3 bg-gray-200 border-2 border-black">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-[#5B21B6]"
            />
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-sky-400 border-2 border-black text-sm font-bold mb-4">
                {question.domain}
              </span>
              <h2 className="text-xl font-bold text-slate-800">{question.question}</h2>
            </div>

            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => {
                const isSelected = answers[question.id] === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(question.id, index)}
                    className={`w-full text-left p-4 border-4 border-black transition-all ${
                      isSelected
                        ? 'bg-[#5B21B6] text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-bold flex-shrink-0 ${
                        isSelected ? 'bg-white text-black' : 'bg-gray-100'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <Button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                variant="outline"
                className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentQuestion === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={answeredCount < questions.length}
                  className="bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Submit Exam
                  <CheckCircle className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                  className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Question Navigator */}
        <div className="mt-6 bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-sm font-bold mb-3">Question Navigator</h3>
          <div className="grid grid-cols-8 gap-2">
            {questions.map((q, index) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = index === currentQuestion;
              
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-10 h-10 border-2 border-black font-bold text-sm ${
                    isCurrent
                      ? 'bg-[#5B21B6] text-white'
                      : isAnswered
                      ? 'bg-sky-400 text-black'
                      : 'bg-white text-black'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}