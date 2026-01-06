import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, BookOpen, Brain, Lightbulb, ArrowRight, GraduationCap, ThermometerSun, Refrigerator, UserX, Calendar, AlertTriangle, Droplets, Trophy, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PointsDisplay from '@/components/gamification/PointsDisplay';

import ProgressRing from '@/components/dashboard/ProgressRing';
import WeekCard from '@/components/dashboard/WeekCard';
import QuickStats from '@/components/dashboard/QuickStats';
import OfflineIndicator from '@/components/OfflineIndicator';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        // Redirect to landing if not authenticated
        window.location.href = createPageUrl('Landing');
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
    
    // Cache critical data for offline use
    const cacheOfflineData = async () => {
      try {
        localStorage.setItem('servsafe_curriculum', JSON.stringify(curriculumData));
        localStorage.setItem('servsafe_flashcards', JSON.stringify(flashcards));
        localStorage.setItem('servsafe_last_sync', new Date().toISOString());
        
        // Cache user progress data
        if (navigator.onLine) {
          const [progress, quizzes, flashcardProg, exams] = await Promise.all([
            base44.entities.StudyProgress.list(),
            base44.entities.QuizScore.list(),
            base44.entities.FlashcardProgress.list(),
            base44.entities.PracticeExam.list()
          ]);
          
          localStorage.setItem('servsafe_study_progress', JSON.stringify(progress));
          localStorage.setItem('servsafe_quiz_scores', JSON.stringify(quizzes));
          localStorage.setItem('servsafe_flashcard_progress', JSON.stringify(flashcardProg));
          localStorage.setItem('servsafe_practice_exams', JSON.stringify(exams));
        }
      } catch (e) {
        console.error('Failed to cache offline data:', e);
      }
    };
    
    cacheOfflineData();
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

  const { data: userPoints = [] } = useQuery({
    queryKey: ['userPoints'],
    queryFn: () => base44.entities.UserPoints.list()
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

  const totalPoints = userPoints.reduce((sum, p) => sum + p.points_earned, 0);

  const stats = {
    lessonsCompleted: completedLessons,
    totalLessons,
    cardsMastered: masteredCards,
    totalCards,
    bestScore,
    currentWeek: getCurrentWeek()
  };

  const handleLogout = () => {
    base44.auth.logout(createPageUrl('Landing'));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <OfflineIndicator />
      {/* Header */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">ServSafe Manager</h1>
              <p className="text-xs text-slate-500">Food Safety Training</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <Link to={createPageUrl('Achievements')}>
              <PointsDisplay points={totalPoints} />
            </Link>

            {/* Priority buttons - always visible */}
            <Link to={createPageUrl('PracticeExams')}>
              <Button className="bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                <BookOpen className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Practice Exams</span>
              </Button>
            </Link>

            {/* Hidden on mobile */}
            <div className="hidden lg:contents">
              <Link to={createPageUrl('AIAssistant')}>
                <Button className="bg-purple-500 hover:bg-purple-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Zap className="w-4 h-4 mr-2" />
                  AI Assistant
                </Button>
              </Link>
              <Link to={createPageUrl('CrisisMode')}>
                <Button className="bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Crisis Mode
                </Button>
              </Link>
              <Link to={createPageUrl('TCSTracker')}>
                <Button className="bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  TCS Tracker
                </Button>
              </Link>
              <Link to={createPageUrl('StaffHealth')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <UserX className="w-4 h-4 mr-2" />
                  Staff Health
                </Button>
              </Link>
              <Link to={createPageUrl('SanitationStation')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Droplets className="w-4 h-4 mr-2" />
                  Sanitation
                </Button>
              </Link>
              <Link to={createPageUrl('SmartFridge')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Refrigerator className="w-4 h-4 mr-2" />
                  Smart Fridge
                </Button>
              </Link>
              <Link to={createPageUrl('TempChecker')}>
                <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <ThermometerSun className="w-4 h-4 mr-2" />
                  Temp Checker
                </Button>
              </Link>
              <Link to={createPageUrl('Flashcards')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Brain className="w-4 h-4 mr-2" />
                  Flashcards
                </Button>
              </Link>
              <Link to={createPageUrl('Resources')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Resources
                </Button>
              </Link>
            </div>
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
          <div className="bg-[#5B21B6] border-4 border-black p-6 md:p-8 text-white relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="absolute inset-0 opacity-10">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80" 
                alt="Chef"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#5B21B6] via-[#5B21B6]/95 to-[#5B21B6]/80" />
            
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
                  <Button className="bg-sky-400 text-black hover:bg-sky-500 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold">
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
            <div className="w-10 h-10 bg-sky-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <GraduationCap className="w-5 h-5 text-black" />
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
            <div className="relative bg-[#5B21B6] border-4 border-black p-6 text-white hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80" 
                  alt="Study"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <Brain className="w-10 h-10 mb-3" />
                <h3 className="text-xl font-bold mb-1">Practice Flashcards</h3>
                <p className="text-white/80 text-sm">
                  {totalCards} cards across 4 categories
                </p>
              </div>
            </div>
          </Link>

          <Link to={createPageUrl('Resources')}>
            <div className="relative bg-sky-400 border-4 border-black p-6 text-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1606787366850-de6ba86b9412?w=800&q=80" 
                  alt="Resources"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <Lightbulb className="w-10 h-10 mb-3" />
                <h3 className="text-xl font-bold mb-1">Study Resources</h3>
                <p className="text-black/70 text-sm">
                  Infographics, checklists, and quick references
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
        </main>

        {/* Footer with Branding */}
        <footer className="bg-white border-t-4 border-black py-4 mt-12">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
                alt="Speak Life Learning Academy"
                className="h-8 w-auto"
              />
              <p className="text-sm text-slate-600">
                Powered by <span className="font-bold text-slate-800">Speak Life Learning Academy</span>
              </p>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              size="sm"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#5B21B6] border-2 border-black flex items-center justify-center text-white text-xs font-bold">
                  {user?.full_name?.[0] || 'U'}
                </div>
                <span className="max-w-[120px] truncate">{user?.full_name || 'User'}</span>
              </div>
            </Button>
          </div>
        </footer>
        </div>
        );
        }