import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, BookOpen, Brain, Lightbulb, ArrowRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

import ProgressRing from '@/components/dashboard/ProgressRing';
import WeekCard from '@/components/dashboard/WeekCard';
import QuickStats from '@/components/dashboard/QuickStats';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        // User not logged in
      }
    };
    fetchUser();
  }, []);

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  // Calculate overall progress
  const totalLessons = curriculumData.reduce((acc, week) => acc + week.topics.length, 0);
  const completedLessons = studyProgress.filter(p => p.completed).length;
  const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  // Calculate week progress
  const getWeekProgress = (weekNum) => {
    const weekData = curriculumData.find(w => w.week === weekNum);
    if (!weekData) return 0;
    const weekLessons = weekData.topics.map(t => t.id);
    const completedWeekLessons = studyProgress.filter(
      p => weekLessons.includes(p.lesson_id) && p.completed
    ).length;
    return weekData.topics.length > 0 ? (completedWeekLessons / weekData.topics.length) * 100 : 0;
  };

  // Find current week
  const getCurrentWeek = () => {
    for (let i = 1; i <= 5; i++) {
      if (getWeekProgress(i) < 100) return i;
    }
    return 5;
  };

  // Stats
  const totalCards = Object.values(flashcards).flat().length;
  const masteredCards = flashcardProgress.filter(p => p.mastered).length;
  const bestScore = quizScores.length > 0 
    ? Math.max(...quizScores.map(s => s.score))
    : null;

  const stats = {
    lessonsCompleted: completedLessons,
    totalLessons,
    cardsMastered: masteredCards,
    totalCards,
    bestScore,
    currentWeek: getCurrentWeek()
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">ServSafe Manager</h1>
              <p className="text-xs text-slate-500">Food Safety Training</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to={createPageUrl('Flashcards')}>
              <Button variant="ghost" size="sm">
                <Brain className="w-4 h-4 mr-2" />
                Flashcards
              </Button>
            </Link>
            <Link to={createPageUrl('Resources')}>
              <Button variant="ghost" size="sm">
                <Lightbulb className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full transform translate-x-20 -translate-y-20" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full transform -translate-x-10 translate-y-10" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <ProgressRing progress={overallProgress} size={140} strokeWidth={10} color="teal" />
              
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  {user ? `Welcome back, ${user.full_name || 'Future Manager'}!` : 'Welcome, Future Manager!'}
                </h2>
                <p className="text-teal-100 mb-4">
                  {overallProgress === 0 
                    ? "Ready to begin your food safety certification journey?"
                    : overallProgress === 100
                    ? "Congratulations! You've completed all lessons!"
                    : `You're ${Math.round(overallProgress)}% through the curriculum. Keep going!`}
                </p>
                
                <Link to={createPageUrl(`WeekDetail?week=${getCurrentWeek()}`)}>
                  <Button className="bg-white text-teal-600 hover:bg-teal-50">
                    {overallProgress === 0 ? 'Start Learning' : 'Continue Learning'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <QuickStats stats={stats} />
        </motion.div>

        {/* Weekly Modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Weekly Modules</h2>
              <p className="text-sm text-slate-500">5-week comprehensive curriculum</p>
            </div>
          </div>

          <div className="grid gap-4">
            {curriculumData.map((week, index) => {
              const progress = getWeekProgress(week.week);
              const previousWeekProgress = week.week > 1 ? getWeekProgress(week.week - 1) : 100;
              const isUnlocked = previousWeekProgress >= 50 || week.week === 1;
              
              return (
                <WeekCard
                  key={week.week}
                  week={week}
                  progress={progress}
                  isUnlocked={isUnlocked}
                  index={index}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <Link to={createPageUrl('Flashcards')}>
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white hover:shadow-lg transition-all hover:scale-[1.02]">
              <Brain className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-1">Practice Flashcards</h3>
              <p className="text-purple-100 text-sm">
                {totalCards} cards across 4 categories
              </p>
            </div>
          </Link>
          
          <Link to={createPageUrl('Resources')}>
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white hover:shadow-lg transition-all hover:scale-[1.02]">
              <Lightbulb className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-1">Study Resources</h3>
              <p className="text-amber-100 text-sm">
                Infographics, checklists, and quick references
              </p>
            </div>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}