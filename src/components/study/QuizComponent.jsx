import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Trophy, RotateCcw, Sparkles, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { base44 } from '@/api/base44Client';

export default function QuizComponent({ questions, weekNumber, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [aiTip, setAiTip] = useState('');
  const [loadingTip, setLoadingTip] = useState(false);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question?.correct;
  const score = Math.round((answers.filter(a => a).length / questions.length) * 100);

  const handleSelect = async (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    setAnswers([...answers, index === question.correct]);

    // Generate AI tip if answer is incorrect
    if (index !== question.correct) {
      setLoadingTip(true);
      try {
        const tip = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a ServSafe food safety expert. A student answered this quiz question incorrectly:

Question: ${question.question}
Correct Answer: ${question.options[question.correct]}
Student's Answer: ${question.options[index]}
Explanation: ${question.explanation}

Provide a helpful, constructive tip (2-3 sentences) to help them remember the correct answer for the ServSafe exam. Focus on practical memory techniques or mnemonics.`,
          add_context_from_internet: false
        });
        setAiTip(tip);
      } catch (e) {
        setAiTip('');
      } finally {
        setLoadingTip(false);
      }
    } else {
      setAiTip('');
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAiTip('');
    } else {
      setIsComplete(true);
      if (onComplete) {
        onComplete({
          weekNumber,
          score,
          totalQuestions: questions.length,
          correctAnswers: answers.filter(a => a).length + (isCorrect ? 1 : 0)
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setIsComplete(false);
  };

  if (isComplete) {
    const finalScore = Math.round(((answers.filter(a => a).length) / questions.length) * 100);
    const passed = finalScore >= 70;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className={`w-20 h-20 mx-auto mb-6 flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${passed ? 'bg-sky-400' : 'bg-white'}`}>
          <Trophy className={`w-10 h-10 ${passed ? 'text-black' : 'text-gray-600'}`} />
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {passed ? 'Great Job!' : 'Keep Practicing!'}
        </h2>
        
        <p className="text-slate-600 mb-6">
          You scored {finalScore}% ({answers.filter(a => a).length}/{questions.length} correct)
        </p>

        <div className={`inline-block px-4 py-2 text-sm font-bold mb-6 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${passed ? 'bg-sky-400 text-black' : 'bg-white text-black'}`}>
          {passed ? 'Passing Score: 70%+ ✓' : 'Need 70% to pass'}
        </div>

        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={handleRestart}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-500 mb-2">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round((currentQuestion / questions.length) * 100)}% Complete</span>
        </div>
        <Progress value={(currentQuestion / questions.length) * 100} className="h-2" />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <h3 className="text-xl font-semibold text-slate-800 mb-6">
            {question?.question}
          </h3>

          <div className="space-y-3">
            {question?.options.map((option, index) => {
              let bgColor = 'bg-white hover:bg-gray-50 border-black border-4';
              
              if (showResult) {
                if (index === question.correct) {
                  bgColor = 'bg-sky-400 border-black border-4';
                } else if (index === selectedAnswer && !isCorrect) {
                  bgColor = 'bg-white border-black border-4';
                }
              } else if (selectedAnswer === index) {
                bgColor = 'bg-gray-100 border-black border-4';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left transition-all ${bgColor} ${!showResult && 'cursor-pointer'} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      showResult && index === question.correct ? 'bg-green-500 text-white' :
                      showResult && index === selectedAnswer && !isCorrect ? 'bg-red-500 text-white' :
                      'bg-slate-200 text-slate-600'
                    }`}>
                      {showResult && index === question.correct ? <CheckCircle className="w-5 h-5" /> :
                       showResult && index === selectedAnswer && !isCorrect ? <XCircle className="w-5 h-5" /> :
                       String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-slate-700">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-4 border-4 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isCorrect ? 'bg-sky-400' : 'bg-white'}`}
              >
                <div className="flex items-start gap-2 mb-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      {isCorrect ? 'Correct! ' : 'Not quite. '}ServSafe Guideline
                    </p>
                    <p className={`text-sm font-medium ${isCorrect ? 'text-black' : 'text-gray-800'}`}>
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* AI-Generated Tip for Incorrect Answers */}
              {!isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-3 p-4 bg-purple-50 border-4 border-purple-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-[#5B21B6] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#5B21B6] mb-1">
                        AI Study Tip
                      </p>
                      {loadingTip ? (
                        <div className="flex items-center gap-2 text-slate-600">
                          <div className="w-4 h-4 border-2 border-[#5B21B6] border-t-transparent rounded-full animate-spin" />
                          <span className="text-sm">Generating helpful tip...</span>
                        </div>
                      ) : aiTip ? (
                        <p className="text-sm text-slate-700 leading-relaxed">{aiTip}</p>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}

          {/* Next button */}
          {showResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 flex justify-end"
            >
              <Button onClick={handleNext} className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold">
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}