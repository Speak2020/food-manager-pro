import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Lightbulb, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MiniQuiz({ questions, title, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const question = questions[currentQuestion];
  const userAnswer = answers[currentQuestion];

  const handleAnswer = (answerIndex) => {
    setAnswers({ ...answers, [currentQuestion]: answerIndex });
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    } else {
      setShowResults(true);
      const correctCount = questions.filter((q, idx) => answers[idx] === q.correct).length;
      if (onComplete) onComplete(correctCount, questions.length);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setShowExplanation(false);
  };

  if (showResults) {
    const correctCount = questions.filter((q, idx) => answers[idx] === q.correct).length;
    const score = (correctCount / questions.length) * 100;
    const passed = score >= 70;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`border-4 border-black p-6 ${passed ? 'bg-green-50' : 'bg-amber-50'}`}
      >
        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto mb-3 border-2 border-black flex items-center justify-center ${
            passed ? 'bg-green-400' : 'bg-amber-400'
          }`}>
            {passed ? <Trophy className="w-8 h-8 text-black" /> : <Lightbulb className="w-8 h-8 text-black" />}
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">
            {passed ? 'Great Job! 🎉' : 'Keep Learning!'}
          </h3>
          <p className="text-lg font-bold text-slate-700">
            {correctCount}/{questions.length} Correct ({Math.round(score)}%)
          </p>
        </div>

        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
          {questions.map((q, idx) => {
            const isCorrect = answers[idx] === q.correct;
            return (
              <div key={idx} className="bg-white border-2 border-slate-300 p-3">
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800 mb-1">Q{idx + 1}: {q.question}</p>
                    {!isCorrect && (
                      <p className="text-xs text-slate-600 italic">{q.explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Button
          onClick={handleRetry}
          className="w-full bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
        >
          Try Again
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <span className="text-sm font-bold text-slate-500">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>
        <div className="w-full h-2 bg-slate-200 border-2 border-black">
          <div 
            className="h-full bg-[#2E0854] transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <p className="text-base font-bold text-slate-800 mb-4">{question.question}</p>
          
          <div className="space-y-2 mb-6">
            {question.options.map((option, idx) => {
              const isSelected = userAnswer === idx;
              const showCorrect = showExplanation && idx === question.correct;
              const showWrong = showExplanation && isSelected && idx !== question.correct;

              return (
                <button
                  key={idx}
                  onClick={() => !showExplanation && handleAnswer(idx)}
                  disabled={showExplanation}
                  className={`w-full text-left p-3 border-2 border-black transition-all ${
                    showCorrect ? 'bg-green-400 text-black' :
                    showWrong ? 'bg-red-400 text-black' :
                    isSelected ? 'bg-[#2E0854] text-white' :
                    'bg-white hover:bg-slate-50'
                  } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 border-2 border-black flex items-center justify-center text-xs font-bold ${
                      showCorrect ? 'bg-white text-black' :
                      showWrong ? 'bg-white text-black' :
                      isSelected ? 'bg-white text-black' :
                      'bg-slate-100'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="font-medium text-sm">{option}</span>
                    {showCorrect && <CheckCircle className="w-4 h-4 ml-auto" />}
                    {showWrong && <XCircle className="w-4 h-4 ml-auto" />}
                  </div>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 border-2 mb-6 ${
                userAnswer === question.correct 
                  ? 'bg-green-50 border-green-300' 
                  : 'bg-sky-50 border-sky-300'
              }`}
            >
              <div className="flex items-start gap-2">
                {userAnswer === question.correct ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <Lightbulb className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold text-sm mb-1">
                    {userAnswer === question.correct ? 'Correct!' : 'Not quite'}
                  </p>
                  <p className="text-sm text-slate-700">{question.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex justify-end">
            <Button
              onClick={handleNext}
              disabled={userAnswer === undefined}
              className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next Question'}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}