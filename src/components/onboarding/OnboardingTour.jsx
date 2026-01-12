import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

const tourSteps = [
  {
    id: 'welcome',
    title: '🎉 Welcome to ServSafe Manager Training!',
    description: "You're on your way to certification! Let's take a quick tour of the features that will help you pass your exam.",
    position: 'center',
    highlight: null
  },
  {
    id: 'curriculum',
    title: '📚 5-Week Curriculum',
    description: 'Complete structured lessons covering all FDA Food Code requirements. Each week builds on the last, taking you from basics to certification-ready.',
    position: 'bottom',
    highlight: '.week-card-0',
    action: 'Click any week to start learning'
  },
  {
    id: 'practice-exams',
    title: '📝 Practice Exams',
    description: 'Take timed 40-question exams that mirror the real ServSafe test. Get instant feedback and detailed explanations for every answer.',
    position: 'top',
    highlight: '[data-tour="practice-exams"]',
    action: 'Essential for exam readiness'
  },
  {
    id: 'flashcards',
    title: '🧠 Interactive Flashcards',
    description: 'Master temperatures, pathogens, and procedures with 50+ flashcards. Track your progress and focus on weak areas.',
    position: 'top',
    highlight: '[data-tour="flashcards"]',
    action: 'Great for quick study sessions'
  },
  {
    id: 'tools',
    title: '🔧 Daily Kitchen Tools',
    description: 'Use real-world tools like the Temperature Checker, Smart Fridge organizer, and TCS Tracker for instant food safety guidance.',
    position: 'top',
    highlight: '[data-tour="temp-checker"]',
    action: 'Useful during and after certification'
  },
  {
    id: 'gamification',
    title: '🏆 Earn Points & Badges',
    description: 'Stay motivated by earning points for completing lessons, mastering cards, and passing quizzes. Compete on the leaderboard!',
    position: 'top',
    highlight: '[data-tour="points"]',
    action: 'Click to see your achievements'
  },
  {
    id: 'scenarios',
    title: '🎯 Real-World Scenarios',
    description: 'Practice making food safety decisions with 60+ realistic scenarios covering cooking, storing, hygiene, and more.',
    position: 'top',
    highlight: '[data-tour="scenarios"]',
    action: 'Test your practical knowledge'
  },
  {
    id: 'offline',
    title: '📱 Study Offline',
    description: 'All content works without internet! Study on your commute, during breaks, or anywhere. Your progress syncs when you\'re back online.',
    position: 'center',
    highlight: null,
    action: 'Perfect for busy schedules'
  },
  {
    id: 'ready',
    title: '✅ You\'re All Set!',
    description: "Start with Week 1 lessons, or explore any feature that interests you. Check your email for helpful resources and study tips. Let's get you certified!",
    position: 'center',
    highlight: null,
    action: null
  }
];

export default function OnboardingTour({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Highlight current element
    const step = tourSteps[currentStep];
    if (step.highlight) {
      const element = document.querySelector(step.highlight);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('onboarding-highlight');
      }
    }

    return () => {
      // Remove all highlights
      document.querySelectorAll('.onboarding-highlight').forEach(el => {
        el.classList.remove('onboarding-highlight');
      });
    };
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = async () => {
    await handleComplete();
  };

  const handleComplete = async () => {
    setIsVisible(false);
    try {
      await base44.auth.updateMe({ onboarding_completed: true });
      setTimeout(() => onComplete(), 300);
    } catch (error) {
      console.error('Failed to save onboarding status:', error);
      onComplete();
    }
  };

  const step = tourSteps[currentStep];
  const isCentered = step.position === 'center';

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
        onClick={handleSkip}
      />

      {/* Tour Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          className={`fixed z-50 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${
            isCentered 
              ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg' 
              : 'bottom-8 right-8 w-[90%] max-w-md'
          }`}
        >
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 w-8 h-8 bg-slate-200 hover:bg-slate-300 border-2 border-black flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6">
              {/* Progress */}
              <div className="flex items-center gap-2 mb-4">
                {tourSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 flex-1 border-2 border-black ${
                      index <= currentStep ? 'bg-[#5B21B6]' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                  {currentStep === 0 && <Sparkles className="w-6 h-6 text-amber-500" />}
                  {step.title}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed mb-2">
                  {step.description}
                </p>
                {step.action && (
                  <p className="text-sm text-[#5B21B6] font-semibold">
                    💡 {step.action}
                  </p>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between gap-3">
                <Button
                  onClick={handleSkip}
                  variant="ghost"
                  className="text-slate-600 hover:text-slate-800"
                >
                  Skip Tour
                </Button>

                <div className="flex items-center gap-2">
                  {currentStep > 0 && (
                    <Button
                      onClick={handlePrev}
                      variant="outline"
                      className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  )}
                  <Button
                    onClick={handleNext}
                    className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    {currentStep === tourSteps.length - 1 ? (
                      <>
                        Get Started
                        <CheckCircle className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Step Counter */}
              <p className="text-center text-xs text-slate-500 mt-4">
                Step {currentStep + 1} of {tourSteps.length}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Custom styles for highlighting */}
      <style jsx global>{`
        .onboarding-highlight {
          position: relative;
          z-index: 51 !important;
          box-shadow: 0 0 0 4px rgba(91, 33, 182, 0.5), 0 0 0 9999px rgba(0, 0, 0, 0.6) !important;
          border-radius: 8px;
          animation: pulse-highlight 2s infinite;
        }

        @keyframes pulse-highlight {
          0%, 100% {
            box-shadow: 0 0 0 4px rgba(91, 33, 182, 0.5), 0 0 0 9999px rgba(0, 0, 0, 0.6);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(91, 33, 182, 0.8), 0 0 0 9999px rgba(0, 0, 0, 0.6);
          }
        }
      `}</style>
    </>
  );
}