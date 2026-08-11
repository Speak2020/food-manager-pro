import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { awardPointsSafely } from '@/components/gamification/pointsService';
import { 
  Clock, AlertTriangle, CheckCircle, XCircle, 
  ChevronRight, ChevronLeft, Trophy, BarChart3, Brain, ArrowRight, Lightbulb
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import confetti from 'canvas-confetti';
import ExamAnalysis from './ExamAnalysis';

export default function ExamSession({ questions, examType, domain, onComplete, durationSeconds }) {
  const queryClient = useQueryClient();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  // Use explicit duration when provided; otherwise fall back based on size
  const getInitialTime = () => {
    if (durationSeconds) return durationSeconds;
    if (examType !== 'full') return 900; // 15 min for domain
    if (questions.length >= 200) return 14400; // 4 hours
    if (questions.length >= 70) return 9000; // 2.5 hours
    return 5400; // 90 min for 40-question exam
  };
  const [timeRemaining, setTimeRemaining] = useState(getInitialTime());
  const [showResults, setShowResults] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [examStartTime] = useState(Date.now());
  const [showExplanation, setShowExplanation] = useState(false);
  const [isGeneratingRecommendations, setIsGeneratingRecommendations] = useState(false);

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
    setShowExplanation(false);
  };

  const handleSubmit = async () => {
    const correctCount = questions.filter(q => answers[q.id] === q.correct).length;
    const score = (correctCount / questions.length) * 100;
    const timeTaken = Math.floor((Date.now() - examStartTime) / 1000);
    const passed = score >= 75;

    // Analyze weak areas
    const incorrectQuestions = questions.filter(q => answers[q.id] !== q.correct);
    const weakDomains = {};
    incorrectQuestions.forEach(q => {
      weakDomains[q.domain] = (weakDomains[q.domain] || 0) + 1;
    });

    const examResult = await saveExamMutation.mutateAsync({
      exam_type: examType,
      domain: domain || null,
      score,
      total_questions: questions.length,
      correct_answers: correctCount,
      time_taken_seconds: timeTaken,
      passed,
      metadata: {
        weak_domains: weakDomains,
        incorrect_count: incorrectQuestions.length
      }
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
        time_taken_seconds: timeTaken,
        weak_domains: weakDomains
      }
    }).catch(e => console.error('Failed to track:', e));

    // Generate AI recommendations for weak areas if score < 85% (only for premium users)
    if (score < 85 && incorrectQuestions.length > 0) {
      const user = await base44.auth.me();
      const status = user?.subscription_status || user?.data?.subscription_status;
      const plan = user?.subscription_plan || user?.data?.subscription_plan;
      const hasPremium = (status === 'active' && plan === 'lifetime') || (status === 'active' && plan === 'monthly') || status === 'trial';
      
      if (hasPremium) {
        generateStudyRecommendations(incorrectQuestions, weakDomains);
      }
    }

    setShowResults(true);

    if (passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const generateStudyRecommendations = async (incorrectQuestions, weakDomains) => {
    setIsGeneratingRecommendations(true);
    
    try {
      const topWeakDomains = Object.entries(weakDomains)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([domain, count]) => `${domain} (${count} incorrect)`);

      const incorrectTopics = incorrectQuestions.map(q => q.question).slice(0, 5);

      // Generate targeted flashcards for weak areas
      const flashcardPrompt = `Based on this ServSafe practice exam performance, create 5 targeted flashcards for the weakest areas:

Weak Domains: ${topWeakDomains.join(', ')}
Sample Incorrect Questions:
${incorrectTopics.map((q, i) => `${i + 1}. ${q}`).join('\n')}

Create flashcards that:
- Focus on the specific concepts they missed
- Use FDA Food Code references where applicable
- Include practical scenarios
- Help reinforce correct understanding

Format each as:
**Q: [Question]**
A: [Answer]`;

      const flashcards = await base44.integrations.Core.InvokeLLM({
        prompt: flashcardPrompt,
        add_context_from_internet: false
      });

      // Generate study notes
      const notesPrompt = `Based on this ServSafe exam performance, create focused study notes for improvement:

Weak Areas: ${topWeakDomains.join(', ')}

Create concise study notes that:
- Summarize key concepts for each weak domain
- Highlight common mistakes and misconceptions
- Include memory aids and critical numbers
- Reference FDA Food Code sections

Keep notes clear, organized, and action-oriented.`;

      const studyNotes = await base44.integrations.Core.InvokeLLM({
        prompt: notesPrompt,
        add_context_from_internet: false
      });

      // Store recommendations in localStorage for the results page
      localStorage.setItem('exam_recommendations', JSON.stringify({
        flashcards,
        studyNotes,
        weakDomains: topWeakDomains,
        generated: new Date().toISOString()
      }));
    } catch (e) {
      console.error('Failed to generate recommendations:', e);
    } finally {
      setIsGeneratingRecommendations(false);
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
    const recommendations = JSON.parse(localStorage.getItem('exam_recommendations') || 'null');

    return (
      <div className="min-h-screen bg-sky-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {isGeneratingRecommendations && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#2E0854] border-4 border-black p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 text-white">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <p className="font-bold">Generating personalized study recommendations based on your performance...</p>
              </div>
            </motion.div>
          )}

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

            {/* AI Recommendations */}
            {recommendations && !isGeneratingRecommendations && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 mb-6 text-white"
              >
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  Personalized Study Recommendations
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  Based on your exam performance, here are AI-generated resources to help you improve:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-white/10 border-2 border-white/20 p-4">
                    <h4 className="font-bold mb-2">📝 Targeted Flashcards</h4>
                    <p className="text-sm text-white/80">Custom flashcards for your weak areas saved to Study Spark</p>
                  </div>
                  <div className="bg-white/10 border-2 border-white/20 p-4">
                    <h4 className="font-bold mb-2">📚 Study Notes</h4>
                    <p className="text-sm text-white/80">Focused notes on concepts you need to review</p>
                  </div>
                </div>
                
                <Link to={createPageUrl('AIAssistant')}>
                  <Button className="w-full mt-4 bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
                    View Recommendations in Study Spark
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            )}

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

            <div className="space-y-3 mb-6">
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

            {/* Show Explanation Button */}
            {answers[question.id] !== undefined && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <Button
                  onClick={() => setShowExplanation(!showExplanation)}
                  variant="outline"
                  className="w-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
                </Button>
                
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 p-4 bg-sky-50 border-2 border-sky-300 overflow-hidden"
                    >
                      <div className="flex items-start gap-3">
                        {answers[question.id] === question.correct ? (
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                        )}
                        <div>
                          <p className="font-bold mb-2">
                            {answers[question.id] === question.correct ? 'Correct!' : 'Incorrect'}
                          </p>
                          {answers[question.id] !== question.correct && (
                            <p className="text-sm mb-2">
                              <span className="font-bold">Correct answer:</span> {question.options[question.correct]}
                            </p>
                          )}
                          <p className="text-sm text-slate-700">{question.explanation}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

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