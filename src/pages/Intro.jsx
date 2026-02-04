import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  ChefHat, BookOpen, Brain, Trophy, ThermometerSun,
  Zap, Calendar, Users, ArrowRight, CheckCircle } from
'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

const TOUR_STEPS = [
{
  icon: BookOpen,
  title: "5-Week Curriculum",
  description: "Structured learning path covering all ServSafe Manager certification topics, from pathogens to pest control.",
  image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/6d2fba3f9_IMG_2446.jpg"
},
{
  icon: Brain,
  title: "Interactive Learning",
  description: "Practice with flashcards, quizzes, and full 40-question mock exams. Track your progress every step of the way.",
  image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/cb27d845d_IMG_2445.jpeg"
},
{
  icon: ThermometerSun,
  title: "Daily Kitchen Tools",
  description: "Real-world tools for temperature checking, TCS tracking, smart fridge organization, and staff health decisions.",
  image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/6d2fba3f9_IMG_2446.jpg"
},
{
  icon: Trophy,
  title: "Gamification & Achievements",
  description: "Earn points, unlock badges, maintain streaks, and compete on leaderboards. Make studying engaging and fun.",
  image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/cb27d845d_IMG_2445.jpeg"
}];


export default function Intro() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const user = await base44.auth.me();
        if (user?.data?.onboarding_completed) {
          navigate(createPageUrl('Home'));
          return;
        }
      } catch (e) {
        // Not authenticated, redirect to Pricing
        navigate(createPageUrl('Pricing'));
        return;
      } finally {
        setIsLoading(false);
      }
    };
    checkOnboardingStatus();
  }, [navigate]);

  const handleNext = async () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await base44.auth.updateMe({ data: { onboarding_completed: true } });
      navigate(createPageUrl('Home'));
    }
  };

  const handleSkip = async () => {
    await base44.auth.updateMe({ data: { onboarding_completed: true } });
    navigate(createPageUrl('Home'));
  };

  const step = TOUR_STEPS[currentStep];
  const Icon = step.icon;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-violet-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-violet-950 p-4 min-h-screen from-[#5B21B6] via-purple-600 to-[#5B21B6] flex items-center justify-center">
      <div className="max-w-5xl w-full">
        {/* Welcome Screen - Only show on first step */}
        {currentStep === 0 &&
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }} className="bg-violet-900 mb-8 text-center">


            <div className="bg-slate-100 mb-6 mx-auto w-20 h-20 border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-10 h-10 text-[#5B21B6]" />
            </div>
            <h1 className="text-zinc-100 mb-4 text-4xl font-bold md:text-5xl">Welcome to ServSafe Manager

          </h1>
            <p className="text-xl text-purple-100 mb-2">
              Your complete certification training platform
            </p>
            <p className="text-purple-200">
              Let's take a quick tour of what you can do
            </p>
          </motion.div>
        }

        {/* Tour Card */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">

          {/* Image Section */}
          <div className="relative h-64 md:h-80 overflow-hidden border-b-4 border-black">
            <img
              src={step.image}
              alt={step.title}
              className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-3 bg-white border-4 border-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="w-10 h-10 bg-[#5B21B6] border-2 border-black flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-slate-800">{step.title}</span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-12">
            <p className="text-lg text-slate-700 mb-8 leading-relaxed">
              {step.description}
            </p>

            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-3 mb-8">
              {TOUR_STEPS.map((_, index) =>
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-3 h-3 rounded-full border-2 border-black transition-all ${
                index === currentStep ?
                'bg-[#5B21B6] w-8' :
                index < currentStep ?
                'bg-sky-400' :
                'bg-white'}`
                } />

              )}
            </div>

            {/* Feature Highlights for last step */}
            {currentStep === TOUR_STEPS.length - 1 &&
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                <div className="text-center p-3 bg-sky-100 border-2 border-black">
                  <BookOpen className="w-6 h-6 mx-auto mb-1 text-[#5B21B6]" />
                  <p className="text-xs font-bold">15 Lessons</p>
                </div>
                <div className="text-center p-3 bg-sky-100 border-2 border-black">
                  <Brain className="w-6 h-6 mx-auto mb-1 text-[#5B21B6]" />
                  <p className="text-xs font-bold">100+ Flashcards</p>
                </div>
                <div className="text-center p-3 bg-sky-100 border-2 border-black">
                  <Zap className="w-6 h-6 mx-auto mb-1 text-[#5B21B6]" />
                  <p className="text-xs font-bold">Works Offline</p>
                </div>
                <div className="text-center p-3 bg-sky-100 border-2 border-black">
                  <Trophy className="w-6 h-6 mx-auto mb-1 text-[#5B21B6]" />
                  <p className="text-xs font-bold">10 Badges</p>
                </div>
              </motion.div>
            }

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleNext}
                className="flex-1 bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6">

                {currentStep === TOUR_STEPS.length - 1 ?
                <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Start Learning
                  </> :

                <>
                    Next
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                }
              </Button>
              
              <Button
                onClick={handleSkip}
                variant="outline"
                className="bg-white hover:bg-gray-100 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6">

                Skip Tour
              </Button>
            </div>

            {/* Step Counter */}
            <div className="text-center mt-6 text-sm text-slate-500">
              Step {currentStep + 1} of {TOUR_STEPS.length}
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-purple-200 mt-6 text-sm">

          You can access all features from your dashboard at any time
        </motion.p>
      </div>
    </div>);

}