import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, Menu, Users, BookOpen, Brain, Calendar, Target, UserX, Droplets, Refrigerator, ThermometerSun, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import ContentCacher from '@/components/offline/ContentCacher';
import { registerServiceWorker, requestPersistentStorage } from '@/components/utils/pwaRegister';
import { initOfflineSync } from '@/components/utils/offlineSync';

import QuickStats from '@/components/dashboard/QuickStats';
import ExamReadinessScore from '@/components/dashboard/ExamReadinessScore';
import ContinueCard from '@/components/dashboard/ContinueCard';
import WelcomeHero from '@/components/dashboard/WelcomeHero';
import GoalBanner from '@/components/dashboard/GoalBanner';
import GamificationRow from '@/components/dashboard/GamificationRow';
import WeeklySection from '@/components/dashboard/WeeklySection';
import QuickActionsGrid from '@/components/dashboard/QuickActionsGrid';
import OfflineIndicator from '@/components/OfflineIndicator';
import WeekCompletionCelebration from '@/components/gamification/WeekCompletionCelebration';
import { DashboardSkeleton } from '@/components/ui/skeleton-screens';
import { flashcards, curriculumData } from '@/components/curriculum/curriculumData';

import { calculateCurrentStreak, getLongestStreak } from '@/components/gamification/streakService';
import { useGamificationSync } from '@/components/gamification/useGamificationSync';

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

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
        const isOnboarded = userData.onboarding_completed === true || userData.data?.onboarding_completed === true;
        if (!isOnboarded) {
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

  // Wire up gamification: record study activity (streaks), check & award badges
  useGamificationSync();





  // Calculate overall progress
  const totalLessons = curriculumData.reduce((acc, week) => acc + week.topics.length, 0);
  const completedLessons = studyProgress.filter((p) => p.completed).length;
  const overallProgress = totalLessons > 0 ? completedLessons / totalLessons * 100 : 0;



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
    bestScore
  };

  const handleLogout = () => {
    base44.auth.logout(createPageUrl('Landing'));
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <OfflineIndicator />
      <PWAInstallPrompt />
      <WeekCompletionCelebration 
        studyProgress={studyProgress} 
        earnedBadges={earnedBadges} 
        currentStreak={currentStreak} 
      />
      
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
        <WelcomeHero
          user={user}
          overallProgress={overallProgress}
          completedLessons={completedLessons}
          totalLessons={totalLessons} />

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
                You're about to begin a {curriculumData.length}-week program that will prepare you for ServSafe Manager certification. Here's what to expect:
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

        {/* Your Goal Banner - PRIMARY VISUAL ANCHOR - Hidden after Lesson 1 */}
        <GoalBanner completedLessons={completedLessons} overallProgress={overallProgress} />

        {/* Gamification Row */}
        <GamificationRow
          todayMinutes={todayMinutes}
          dailyGoal={user?.daily_study_goal_minutes || 15}
          currentStreak={currentStreak}
          longestStreak={longestStreak}
          earnedBadges={earnedBadges}
          recentBadges={recentBadges}
          completedLessons={completedLessons}
          overallProgress={overallProgress}
        />

        {/* Weekly Modules */}
        <WeeklySection studyProgress={studyProgress} overallProgress={overallProgress} />

        {/* Quick Actions */}
        <QuickActionsGrid totalCards={totalCards} />
        </main>

        </div>);

}