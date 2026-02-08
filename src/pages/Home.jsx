import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, BookOpen, Brain, Lightbulb, ArrowRight, GraduationCap, ThermometerSun, Refrigerator, UserX, Calendar, AlertTriangle, Droplets, Trophy, Zap, Award, Flame, Medal, Download, CheckCircle, Target, Menu, Lock, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import ContentCacher from '@/components/offline/ContentCacher';
import { registerServiceWorker, requestPersistentStorage } from '@/components/utils/pwaRegister';
import { initOfflineSync } from '@/components/utils/offlineSync';

import ProgressRing from '@/components/dashboard/ProgressRing';
import WeekCard from '@/components/dashboard/WeekCard';
import QuickStats from '@/components/dashboard/QuickStats';
import ExamReadinessScore from '@/components/dashboard/ExamReadinessScore';
import ContinueCard from '@/components/dashboard/ContinueCard';
import OfflineIndicator from '@/components/OfflineIndicator';
import StudyTimer from '@/components/study/StudyTimer';
import { DashboardSkeleton } from '@/components/ui/skeleton-screens';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';
import { BADGES } from '@/components/gamification/pointsConfig';
import { calculateCurrentStreak, getLongestStreak } from '@/components/gamification/streakService';

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);

  useEffect(() => {
    // Register service worker for PWA
    registerServiceWorker();
    requestPersistentStorage();

    // Initialize offline sync
    initOfflineSync();

    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);

        // Check if user needs onboarding
        if (!userData.onboarding_completed && !userData.data?.onboarding_completed) {
          window.location.href = createPageUrl('Intro');
          return;
        }

        // Fetch streaks
        const streak = await calculateCurrentStreak();
        const longest = await getLongestStreak();
        setCurrentStreak(streak);
        setLongestStreak(longest);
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
          base44.entities.PracticeExam.list()]
          );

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

    // Pull-to-refresh handlers
    const handleTouchStart = (e) => {
      if (window.scrollY === 0) {
        setStartY(e.touches[0].clientY);
      }
    };

    const handleTouchMove = (e) => {
      if (startY === 0 || window.scrollY > 0) return;
      
      const currentY = e.touches[0].clientY;
      const distance = currentY - startY;
      
      if (distance > 0 && distance < 100) {
        setPullDistance(distance);
      }
    };

    const handleTouchEnd = async () => {
      if (pullDistance > 60) {
        setIsRefreshing(true);
        
        // Refresh data
        try {
          await Promise.all([
            base44.auth.me(),
            base44.entities.StudyProgress.list(),
            base44.entities.StudySession.list(),
            base44.entities.QuizScore.list(),
            base44.entities.FlashcardProgress.list(),
            base44.entities.UserPoints.list(),
            base44.entities.PracticeExam.list(),
            base44.entities.UserBadge.list()
          ]);
          
          // Force a small delay for smooth animation
          await new Promise(resolve => setTimeout(resolve, 500));
          
          window.location.reload();
        } catch (error) {
          console.error('Refresh failed:', error);
        } finally {
          setIsRefreshing(false);
        }
      }
      
      setPullDistance(0);
      setStartY(0);
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: studySessions = [] } = useQuery({
    queryKey: ['studySessions'],
    queryFn: () => base44.entities.StudySession.list()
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

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  const { data: earnedBadges = [] } = useQuery({
    queryKey: ['userBadges'],
    queryFn: () => base44.entities.UserBadge.list()
  });



  // Certificate download handler
  const [isDownloadingCert, setIsDownloadingCert] = useState(false);
  const handleDownloadCertificate = async () => {
    setIsDownloadingCert(true);
    try {
      const response = await base44.functions.invoke('generateCertificate');
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ServSafe-Certificate-${user?.full_name?.replace(/\s+/g, '-') || 'User'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to generate certificate. Please try again.');
    } finally {
      setIsDownloadingCert(false);
    }
  };

  // Calculate overall progress
  const totalLessons = curriculumData.reduce((acc, week) => acc + week.topics.length, 0);
  const completedLessons = studyProgress.filter((p) => p.completed).length;
  const overallProgress = totalLessons > 0 ? completedLessons / totalLessons * 100 : 0;

  // Calculate week progress
  const getWeekProgress = (weekNum) => {
    const weekData = curriculumData.find((w) => w.week === weekNum);
    if (!weekData) return 0;
    const weekLessons = weekData.topics.map((t) => t.id);
    const completedWeekLessons = studyProgress.filter(
      (p) => weekLessons.includes(p.lesson_id) && p.completed
    ).length;
    return weekData.topics.length > 0 ? completedWeekLessons / weekData.topics.length * 100 : 0;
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
  const masteredCards = flashcardProgress.filter((p) => p.mastered).length;
  const bestScore = quizScores.length > 0 ?
  Math.max(...quizScores.map((s) => s.score)) :
  null;

  const totalPoints = userPoints.reduce((sum, p) => sum + p.points_earned, 0);
  const recentBadges = earnedBadges.
  sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).
  slice(0, 3);

  const iconMap = {
    BookOpen, Trophy, Award, Brain, Lightbulb, Zap
  };

  // Calculate today's study minutes
  const today = new Date().toISOString().split('T')[0];
  const todayMinutes = studySessions.
  filter((s) => s.session_date === today).
  reduce((sum, s) => sum + s.duration_minutes, 0);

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
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-sky-100 relative">
      {/* Pull-to-Refresh Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: pullDistance > 0 ? 1 : 0,
          y: Math.min(pullDistance - 20, 50)
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] px-6 py-3 flex items-center gap-3">
          <motion.div
            animate={{ 
              rotate: isRefreshing ? 360 : pullDistance > 60 ? 180 : 0
            }}
            transition={{ 
              duration: isRefreshing ? 1 : 0.3,
              repeat: isRefreshing ? Infinity : 0,
              ease: "linear"
            }}
            className="w-6 h-6 border-3 border-[#2E0854] border-t-transparent rounded-full"
          />
          <span className="text-sm font-bold text-slate-800">
            {isRefreshing ? 'Refreshing...' : pullDistance > 60 ? 'Release to refresh' : 'Pull to refresh'}
          </span>
        </div>
      </motion.div>

      <OfflineIndicator />
      <PWAInstallPrompt />
      
      {/* Header */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
                alt="Food Manager Pro Logo"
                className="w-full h-full object-cover" />

            </div>
            <div className="hidden xs:block sm:block">
              <h1 className="font-bold text-sm sm:text-base text-slate-800">Food Manager Pro</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Food Safety Training</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link to={createPageUrl('Achievements')} data-tour="points">
              <PointsDisplay points={totalPoints} />
            </Link>

            <Link to={createPageUrl('Profile')}>
              <Button
                variant="outline"
                className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold p-1 sm:p-2"
                size="sm">

                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#2E0854] border-2 border-black flex items-center justify-center text-white text-xs font-bold overflow-hidden">
                  {user?.avatar ?
                  user.avatar.startsWith('emoji:') ?
                  <span className="text-sm">
                        {(() => {
                      const emojiId = user.avatar.replace('emoji:', '');
                      const avatars = [
                      { id: 'chef', emoji: '👨‍🍳' },
                      { id: 'chef-woman', emoji: '👩‍🍳' },
                      { id: 'cook', emoji: '🧑‍🍳' },
                      { id: 'food', emoji: '🍽️' },
                      { id: 'hat', emoji: '👨‍🎓' },
                      { id: 'hat-woman', emoji: '👩‍🎓' },
                      { id: 'book', emoji: '📚' },
                      { id: 'star', emoji: '⭐' },
                      { id: 'trophy', emoji: '🏆' },
                      { id: 'fire', emoji: '🔥' },
                      { id: 'rocket', emoji: '🚀' },
                      { id: 'brain', emoji: '🧠' }];

                      return avatars.find((a) => a.id === emojiId)?.emoji || user.full_name?.[0] || 'U';
                    })()}
                      </span> :

                  <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" /> :


                  user?.full_name?.[0] || 'U'
                  }
                </div>
              </Button>
            </Link>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold hidden md:flex text-xs sm:text-sm"
              size="sm">

              Logout
            </Button>

            {/* Navigation Menu Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold p-1.5 sm:p-2" size="sm">
                  <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-h-[400px] overflow-y-auto">
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('PracticeExams')} className="flex items-center gap-2 cursor-pointer">
                    <BookOpen className="w-4 h-4" />
                    Practice Exams
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('ScheduleExam')} className="flex items-center gap-2 cursor-pointer">
                    <Calendar className="w-4 h-4" />
                    Schedule Exam
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Scenarios')} className="flex items-center gap-2 cursor-pointer">
                    <ChefHat className="w-4 h-4" />
                    Scenarios
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('StudyPath')} className="flex items-center gap-2 cursor-pointer">
                    <Target className="w-4 h-4" />
                    Study Path
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('StaffHealth')} className="flex items-center gap-2 cursor-pointer">
                    <UserX className="w-4 h-4" />
                    Staff Health
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('SanitationStation')} className="flex items-center gap-2 cursor-pointer">
                    <Droplets className="w-4 h-4" />
                    Sanitation
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('SmartFridge')} className="flex items-center gap-2 cursor-pointer">
                    <Refrigerator className="w-4 h-4" />
                    Smart Fridge
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('TempChecker')} className="flex items-center gap-2 cursor-pointer">
                    <ThermometerSun className="w-4 h-4" />
                    Temp Checker
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Flashcards')} className="flex items-center gap-2 cursor-pointer">
                    <Brain className="w-4 h-4" />
                    Flashcards
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Resources')} className="flex items-center gap-2 cursor-pointer">
                    <Lightbulb className="w-4 h-4" />
                    Resources
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('InteractiveLab')} className="flex items-center gap-2 cursor-pointer">
                    <Brain className="w-4 h-4" />
                    Interactive Lab
                  </Link>
                </DropdownMenuItem>
                {user?.role === 'admin' &&
                <>
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl('AdminDashboard')} className="flex items-center gap-2 cursor-pointer text-red-600">
                        <ChefHat className="w-4 h-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl('UserManagement')} className="flex items-center gap-2 cursor-pointer text-red-600">
                        <Users className="w-4 h-4" />
                        User Management
                      </Link>
                    </DropdownMenuItem>
                  </>
                }
                <DropdownMenuItem onClick={handleLogout} className="sm:hidden flex items-center gap-2 cursor-pointer text-red-600">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        {/* Content Cacher */}
        <ContentCacher />

        {/* Continue Card */}
        <ContinueCard
          studyProgress={studyProgress}
          practiceExams={practiceExams}
          overallProgress={overallProgress} />


        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 sm:mb-6 md:mb-8">

          <div className="bg-white border-2 sm:border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Content Side */}
              <div className="relative bg-cover bg-center p-4 sm:p-6 md:p-8 text-white flex flex-col justify-center order-2 md:order-1" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80)' }}>
                <div className="absolute inset-0 bg-gradient-to-br from-[#2E0854]/95 to-[#1e1b4b]/95" />
                <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <ProgressRing progress={overallProgress} size={80} strokeWidth={6} color="teal" className="sm:w-[100px]" />
                  <div className="text-center sm:text-left flex-1">
                    <p className="text-purple-200 text-sm sm:text-base mb-2">Welcome back,</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
                      {user?.full_name || 'Manager'}
                    </h2>
                    {overallProgress === 0 ?
                    <div className="bg-sky-400 border-2 border-black px-4 py-2 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <p className="text-black font-bold text-sm">🚀 Ready to begin? Start with Week 1, Lesson 1</p>
                      </div> :
                    overallProgress === 100 ?
                    <div className="bg-green-400 border-2 border-black px-4 py-2 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <p className="text-black font-bold text-sm">🎉 Curriculum complete! Ready for practice exams?</p>
                      </div> :

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-purple-100">
                          <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                          <p className="text-sm">
                            Your next step: <span className="font-bold text-sky-300">
                              {(() => {
                              const currentWeek = getCurrentWeek();
                              const weekData = curriculumData.find((w) => w.week === currentWeek);
                              if (!weekData) return "Continue your journey";
                              const incompleteLessons = weekData.topics.filter(
                                (topic) => !studyProgress.find((p) => p.lesson_id === topic.id && p.completed)
                              );
                              if (incompleteLessons.length > 0) {
                                return `Week ${currentWeek}, ${incompleteLessons[0].title}`;
                              }
                              return `Start Week ${currentWeek + 1}`;
                            })()}
                            </span>
                          </p>
                        </div>
                        <p className="text-purple-200 text-xs">
                          {Math.round(overallProgress)}% complete • {completedLessons} of {totalLessons} lessons done
                        </p>
                      </div>
                    }
                  </div>
                </div>
                
                <p className="relative z-10 text-purple-100 text-sm sm:text-base mb-4 sm:mb-6 text-center sm:text-left">
                  {overallProgress === 0 ?
                  "Your complete ServSafe Manager certification training starts here. Let's master food safety together, one lesson at a time." :
                  overallProgress === 100 ?
                  "Outstanding! All curriculum complete. Now solidify your knowledge with practice exams before the real test." :
                  "Keep up the great work! You're making excellent progress towards ServSafe Manager certification."}
                </p>

                <div className="relative z-10 flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 items-center sm:items-start">
                  {overallProgress === 100 ?
                  <>
                      <Link to={createPageUrl('PracticeExams')} className="w-full sm:w-auto">
                        <Button className="bg-[#2E0854] text-white hover:bg-[#1e1b4b] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold text-sm w-full min-h-11" size="sm">
                          Take Practice Exam
                          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                        </Button>
                      </Link>
                      <Button
                      onClick={handleDownloadCertificate}
                      disabled={isDownloadingCert}
                      className="bg-amber-400 text-black hover:bg-amber-500 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold text-sm w-full sm:w-auto min-h-11"
                      size="sm">

                        {isDownloadingCert ?
                      <>
                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                            Generating...
                          </> :

                      <>
                            <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                            Download Certificate
                          </>
                      }
                      </Button>
                    </> :

                  <Link to={createPageUrl(`WeekDetail?week=${getCurrentWeek()}`)} className="w-full sm:w-auto">
                      <Button className="bg-[#2E0854] text-white hover:bg-[#1e1b4b] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold text-sm w-full min-h-11" size="sm">
                        {overallProgress === 0 ? 'Start Learning' : 'Continue Learning'}
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                      </Button>
                    </Link>
                  }
                </div>
              </div>

              {/* Image Side */}
              <div className="relative h-64 md:h-auto order-1 md:order-2">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/663c735fe_blue.png"
                  alt="Professional chef in commercial kitchen"
                  className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#2E0854]/30 to-transparent" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 sm:mb-6 md:mb-8">

          {overallProgress === 0 ?
          <div className="bg-sky-300 p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🚀 Ready to Start Your Journey?</h3>
              <p className="text-slate-600 mb-4">
                You're about to begin a 5-week program that will prepare you for ServSafe Manager certification. Here's what to expect:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200">
                  <BookOpen className="w-5 h-5 text-slate-700" />
                  <div>
                    <p className="font-bold text-slate-800">{stats.totalLessons} Lessons</p>
                    <p className="text-xs text-slate-600">Complete at your pace</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200">
                  <Brain className="w-5 h-5 text-slate-700" />
                  <div>
                    <p className="font-bold text-slate-800">{stats.totalCards} Flashcards</p>
                    <p className="text-xs text-slate-600">Master key concepts</p>
                  </div>
                </div>
              </div>
            </div> :
          overallProgress === 100 ?
          <div className="bg-gradient-to-br from-green-400 to-emerald-500 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-2xl font-bold text-black mb-2">🎉 Curriculum Complete!</h3>
              <p className="text-black/80 mb-4">
                You've completed all {stats.totalLessons} lessons and mastered the material. You're ready for the exam!
              </p>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white border-2 border-black px-3 py-1">
                  <span className="text-sm font-bold text-slate-800">✓ All Lessons Done</span>
                </div>
                <div className="bg-white border-2 border-black px-3 py-1">
                  <span className="text-sm font-bold text-slate-800">✓ {stats.cardsMastered}/{stats.totalCards} Cards Mastered</span>
                </div>
                {stats.bestScore && stats.bestScore >= 75 &&
              <div className="bg-white border-2 border-black px-3 py-1">
                    <span className="text-sm font-bold text-slate-800">✓ Passing Score Achieved</span>
                  </div>
              }
              </div>
            </div> :

          <QuickStats stats={stats} />
          }
        </motion.div>

        {/* Exam Readiness Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mb-6 sm:mb-8">

          <ExamReadinessScore
            lessonsCompleted={completedLessons}
            totalLessons={totalLessons}
            cardsMastered={masteredCards}
            totalCards={totalCards}
            practiceExams={practiceExams}
            currentStreak={currentStreak} />

        </motion.div>

        {/* Your Goal Banner - PRIMARY VISUAL ANCHOR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6 sm:mb-8 md:mb-12 bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-50 border-4 sm:border-[6px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative">

          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400 opacity-20 rounded-bl-full" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            <div className="md:col-span-3 p-6 sm:p-8 md:p-12 flex flex-col justify-center relative z-10">
              <div className="inline-flex items-center gap-2 bg-black text-amber-400 border-4 border-black px-4 py-2 mb-4 sm:mb-6 w-fit shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] animate-pulse">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-sm sm:text-base font-bold tracking-wide">YOUR ULTIMATE GOAL</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 leading-tight">
                ServSafe Manager<br />Certification
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-700 mb-4 sm:mb-6 leading-relaxed font-medium">
                Complete the 5-week curriculum, pass your practice exams, and earn your official ServSafe Manager Certification. <span className="text-amber-700 font-bold">This is what you're working towards!</span>
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm sm:text-base">
                  <div className="w-8 h-8 bg-green-500 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-800 font-semibold">Nationally recognized credential</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base">
                  <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Award className="w-5 h-5 text-black" />
                  </div>
                  <span className="text-slate-800 font-semibold">Open doors to management positions</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base">
                  <div className="w-8 h-8 bg-sky-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Target className="w-5 h-5 text-black" />
                  </div>
                  <span className="text-slate-800 font-semibold">Prove your food safety expertise</span>
                </div>
              </div>
              {overallProgress > 0 && overallProgress < 100 &&
              <div className="bg-white border-3 border-black p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-slate-700">Your Progress to Certification</span>
                    <span className="text-2xl font-bold text-amber-600">{Math.round(overallProgress)}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 border-2 border-black">
                    <div
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
                    style={{ width: `${overallProgress}%` }} />

                  </div>
                </div>
              }
            </div>
            <div className="md:col-span-2 relative h-64 md:h-auto">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/3f2220af3_IMG_2448.jpeg"
                alt="ServSafe Manager Certification"
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 border-2 border-amber-400 p-3 backdrop-blur-sm">
                <p className="text-amber-400 font-bold text-sm text-center">
                  ⭐ Achieve Your Professional Certification ⭐
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Gamification Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">

          {/* Study Timer */}
          <div className="sm:col-span-2 lg:col-span-1">
            <StudyTimer
              dailyGoal={user?.daily_study_goal_minutes || 15}
              todayMinutes={todayMinutes} />

          </div>

          {/* Streak Widget */}
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              <div className="text-right">
                <div className="text-2xl sm:text-3xl font-bold text-white">{currentStreak}</div>
                <div className="text-xs text-white/80">day streak</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/90 mb-1 sm:mb-2">
              {overallProgress === 0 ?
              "🌟 Complete your first lesson to start!" :
              currentStreak === 0 ?
              "Start your streak today!" :
              currentStreak >= longestStreak ?
              "🔥 New record! Keep it up!" :
              `Best: ${longestStreak} days`}
            </p>
            <div className="text-xs text-white/70">
              {overallProgress === 0 ?
              "Build consistency with daily study" :
              "Study daily to maintain your streak"}
            </div>
          </div>

          {/* Recent Badges */}
          <div className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <Medal className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
              <h3 className="font-bold text-sm sm:text-base text-slate-800">
                {overallProgress === 0 ? 'Unlock Badges' : 'Recent Badges'}
              </h3>
            </div>
            {recentBadges.length > 0 ?
            <div className="space-y-2">
                {recentBadges.map((badge) => {
                const badgeConfig = BADGES.find((b) => b.id === badge.badge_id);
                const Icon = badgeConfig ? iconMap[badgeConfig.icon] || Award : Award;
                return (
                  <div key={badge.id} className="flex items-center gap-2 p-2 bg-amber-50 border-2 border-amber-200">
                      <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center">
                        <Icon className="w-4 h-4 text-black" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">{badge.badge_name}</p>
                      </div>
                    </div>);

              })}
              </div> :

            <div className="space-y-2">
                <p className="text-xs text-slate-600 mb-3">
                  {overallProgress === 0 ?
                "🏆 Start earning badges now!" :
                "Keep going to unlock more badges!"}
                </p>
                {/* Preview Badges */}
                <div className="flex items-center justify-between p-2 bg-slate-50 border-2 border-slate-300 relative">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-300 border-2 border-black flex items-center justify-center relative">
                      <BookOpen className="w-4 h-4 text-slate-600" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Lock className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-700">First Steps</p>
                      <p className="text-xs text-slate-500">{completedLessons}/1 lessons</p>
                    </div>
                  </div>
                  <div className="w-12 h-1.5 bg-slate-200 border border-black overflow-hidden">
                    <div
                    className="h-full bg-slate-400 transition-all"
                    style={{ width: `${Math.min(completedLessons / 1 * 100, 100)}%` }} />

                  </div>
                </div>

                {completedLessons < 5 &&
              <div className="flex items-center justify-between p-2 bg-slate-50 border-2 border-slate-300 relative">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-300 border-2 border-black flex items-center justify-center relative">
                        <Zap className="w-4 h-4 text-slate-600" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Lock className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-700">Getting Started</p>
                        <p className="text-xs text-slate-500">{completedLessons}/5 lessons</p>
                      </div>
                    </div>
                    <div className="w-12 h-1.5 bg-slate-200 border border-black overflow-hidden">
                      <div
                    className="h-full bg-slate-400 transition-all"
                    style={{ width: `${Math.min(completedLessons / 5 * 100, 100)}%` }} />

                    </div>
                  </div>
              }
              </div>
            }
            <Link to={createPageUrl('Achievements')}>
              <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
                {overallProgress === 0 ? 'See All Badges' : `View All (${earnedBadges.length})`}
              </Button>
            </Link>
          </div>

          {/* Personal Progress */}
          <div className="bg-white border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <Target className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
              <h3 className="font-bold text-sm sm:text-base text-slate-800">My Progress</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-slate-700" />
                  <span className="text-sm font-medium">Lessons</span>
                </div>
                <span className="text-lg font-bold text-slate-700">{completedLessons}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-amber-50 border-2 border-amber-200">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-600" />
                  <span className="text-sm font-medium">Streak</span>
                </div>
                <span className="text-lg font-bold text-amber-600">{currentStreak} days</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-slate-700" />
                  <span className="text-sm font-medium">Badges</span>
                </div>
                <span className="text-lg font-bold text-slate-700">{earnedBadges.length}</span>
              </div>
            </div>
            <Link to={createPageUrl('Achievements')}>
              <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
                View All Achievements
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Weekly Modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}>

          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-700 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                {overallProgress === 0 ? 'Start Your 5-Week Journey' : overallProgress === 100 ? 'Completed Curriculum' : 'Weekly Modules'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {overallProgress === 0 ?
                'Begin with Week 1 to master food safety basics' :
                overallProgress === 100 ?
                'All weeks complete - review anytime' :
                `Week ${stats.currentWeek} of 5 in progress`}
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {curriculumData.map((week, index) => {
              const progress = getWeekProgress(week.week);
              const previousWeekProgress = week.week > 1 ? getWeekProgress(week.week - 1) : 100;
              const isUnlocked = previousWeekProgress >= 50 || week.week === 1;

              return (
                <div key={week.week} className={index === 0 ? 'week-card-0' : ''}>
                  <WeekCard
                    week={week}
                    progress={progress}
                    isUnlocked={isUnlocked}
                    index={index} />

                </div>);

            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 sm:mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

          <Link to={createPageUrl('Flashcards')}>
              <div className="relative bg-white border-2 sm:border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="relative h-32 sm:h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
                  alt="Study flashcards"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
                  <div className="flex items-center gap-2 text-white">
                    <Brain className="w-5 h-5 sm:w-6 sm:h-6" />
                    <h3 className="text-base sm:text-lg font-bold">Practice Flashcards</h3>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4 bg-[#2E0854] text-white">
                <p className="text-xs sm:text-sm text-purple-100">
                  {totalCards} cards across 4 categories
                </p>
              </div>
            </div>
          </Link>

          <Link to={createPageUrl('Resources')}>
              <div className="relative bg-white border-2 sm:border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="relative h-32 sm:h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80"
                  alt="Note taking and studying"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
                  <div className="flex items-center gap-2 text-white">
                    <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
                    <h3 className="text-base sm:text-lg font-bold">Study Resources</h3>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4 bg-sky-400 text-black">
                <p className="text-xs sm:text-sm text-black/80">
                  Infographics, checklists, and quick references
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
        </main>

        {/* Footer with Branding */}
        <footer className="bg-white border-t-2 sm:border-t-4 border-black py-3 sm:py-4 mt-8 sm:mt-12">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 flex items-center justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
              alt="Speak Life Learning Academy"
              className="h-6 sm:h-8 w-auto" />

              <p className="text-xs sm:text-sm text-slate-600">
                Powered by <span className="font-bold text-slate-800">Speak Life Learning Academy</span>
              </p>
            </div>
          </div>
        </footer>
        </div>);

}