import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Trophy, RotateCcw, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ScenarioSimulation({ scenario, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [decisions, setDecisions] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const step = scenario.steps[currentStep];

  const handleDecision = (choice) => {
    const isCorrect = choice.isCorrect;
    const newDecisions = [...decisions, { choice, isCorrect }];
    setDecisions(newDecisions);
    setFeedback(choice.feedback);

    // Wait for user to read feedback before moving on
    setTimeout(() => {
      if (currentStep < scenario.steps.length - 1) {
        setCurrentStep(currentStep + 1);
        setFeedback(null);
      } else {
        setShowResults(true);
        const correctCount = newDecisions.filter(d => d.isCorrect).length;
        if (onComplete) onComplete(correctCount, scenario.steps.length);
      }
    }, 3000);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setDecisions([]);
    setShowResults(false);
    setFeedback(null);
  };

  const correctCount = decisions.filter(d => d.isCorrect).length;
  const score = (correctCount / scenario.steps.length) * 100;

  if (showResults) {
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
            {passed ? 'Excellent Decision Making! 🎉' : 'Good Effort!'}
          </h3>
          <p className="text-lg font-bold text-slate-700">
            {correctCount}/{scenario.steps.length} Correct Decisions ({Math.round(score)}%)
          </p>
        </div>

        <div className="bg-white border-4 border-black p-4 mb-6">
          <h4 className="font-bold text-slate-800 mb-3">Decision Review</h4>
          <div className="space-y-3">
            {scenario.steps.map((step, idx) => {
              const decision = decisions[idx];
              return (
                <div key={idx} className={`p-3 border-2 ${
                  decision.isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
                }`}>
                  <div className="flex items-start gap-2">
                    {decision.isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800 mb-1">Step {idx + 1}: {step.situation}</p>
                      <p className="text-xs text-slate-600">
                        Your choice: {decision.choice.text}
                      </p>
                      {!decision.isCorrect && (
                        <p className="text-xs text-red-700 mt-1 italic">{decision.choice.feedback}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleReset}
            variant="outline"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Retry Scenario
          </Button>
          <Button
            onClick={() => {
              setShowResults(false);
              handleReset();
            }}
            className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
          >
            New Scenario
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-slate-600">
            Step {currentStep + 1} of {scenario.steps.length}
          </span>
          <span className="text-sm font-bold text-slate-600">
            {decisions.filter(d => d.isCorrect).length} Correct
          </span>
        </div>
        <div className="w-full h-2 bg-slate-200 border-2 border-black">
          <div 
            className="h-full bg-[#2E0854] transition-all"
            style={{ width: `${((currentStep + 1) / scenario.steps.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          {/* Situation */}
          <div className="bg-slate-50 border-2 border-slate-300 p-4 mb-6">
            <p className="text-sm font-bold text-slate-800 mb-2">📍 Situation</p>
            <p className="text-slate-700">{step.situation}</p>
          </div>

          {/* Choices */}
          <div className="space-y-3 mb-6">
            <p className="text-sm font-bold text-slate-800">What should you do?</p>
            {step.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => !feedback && handleDecision(choice)}
                disabled={!!feedback}
                className={`w-full text-left p-4 border-4 border-black transition-all ${
                  feedback 
                    ? choice.isCorrect 
                      ? 'bg-green-400 text-black' 
                      : feedback === choice.feedback 
                        ? 'bg-red-400 text-black' 
                        : 'bg-white opacity-50'
                    : 'bg-white hover:bg-slate-50 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                } ${feedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-bold flex-shrink-0 ${
                    feedback && choice.isCorrect ? 'bg-white text-black' : 'bg-slate-100'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{choice.text}</p>
                    {feedback && choice.isCorrect && (
                      <div className="mt-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-bold">Correct!</span>
                      </div>
                    )}
                    {feedback === choice.feedback && !choice.isCorrect && (
                      <div className="mt-2 flex items-center gap-2">
                        <XCircle className="w-4 h-4" />
                        <span className="text-sm font-bold">Incorrect</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 border-2 ${
                  decisions[currentStep]?.isCorrect 
                    ? 'bg-green-50 border-green-300' 
                    : 'bg-sky-50 border-sky-300'
                }`}
              >
                <div className="flex items-start gap-2">
                  {decisions[currentStep]?.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Lightbulb className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold text-sm mb-1">
                      {decisions[currentStep]?.isCorrect ? 'Correct Decision!' : 'Learning Opportunity'}
                    </p>
                    <p className="text-sm text-slate-700">{feedback}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      {currentStep < scenario.steps.length - 1 
                        ? 'Moving to next situation...' 
                        : 'Calculating final score...'}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}