import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChefHat, BookOpen, Brain, Lightbulb, ArrowRight, GraduationCap, ThermometerSun, Refrigerator, UserX, Calendar, AlertTriangle, Droplets, Trophy, Zap, Award, Flame, Medal, Crown, Download, CheckCircle, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PointsDisplay from '@/components/gamification/PointsDisplay';
import OnboardingTour from '@/components/onboarding/OnboardingTour';

import ProgressRing from '@/components/dashboard/ProgressRing';
import WeekCard from '@/components/dashboard/WeekCard';
import QuickStats from '@/components/dashboard/QuickStats';
import OfflineIndicator from '@/components/OfflineIndicator';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';
import { BADGES } from '@/components/gamification/pointsConfig';
import { calculateCurrentStreak, getLongestStreak } from '@/components/gamification/streakService';

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
        
        // Check if user needs onboarding
        if (!userData.onboarding_completed) {
          setShowOnboarding(true);
          // Send welcome email in background
          try {
            await base44.functions.invoke('sendWelcomeEmail');
          } catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
          }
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

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  const { data: earnedBadges = [] } = useQuery({
    queryKey: ['userBadges'],
    queryFn: () => base44.entities.UserBadge.list()
  });

  const { data: leaderboard = [] } = useQuery({
    queryKey: ['leaderboard-preview'],
    queryFn: async () => {
      const allUsers = await base44.entities.User.list();
      const allPoints = await base44.entities.UserPoints.list();

      const userScores = {};
      allPoints.forEach(point => {
        if (!userScores[point.created_by]) {
          userScores[point.created_by] = 0;
        }
        userScores[point.created_by] += (point.points_earned || 0);
      });

      return allUsers
        .map(u => ({
          email: u.email,
          name: u.full_name,
          points: userScores[u.email] || 0
        }))
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          return (a.name || '').localeCompare(b.name || '');
        })
        .slice(0, 5);
    },
    staleTime: 5 * 60 * 1000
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
  const recentBadges = earnedBadges
    .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))
    .slice(0, 3);
  
  const iconMap = {
    BookOpen, Trophy, Award, Brain, Lightbulb, Zap
  };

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
      
      {/* Onboarding Tour */}
      {showOnboarding && (
        <OnboardingTour onComplete={() => setShowOnboarding(false)} />
      )}
      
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
            <Link to={createPageUrl('Achievements')} data-tour="points">
              <PointsDisplay points={totalPoints} />
            </Link>

            <Link to={createPageUrl('Profile')}>
              <Button
                variant="outline"
                className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                size="sm"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#5B21B6] border-2 border-black flex items-center justify-center text-white text-xs font-bold overflow-hidden">
                    {user?.avatar ? (
                      user.avatar.startsWith('emoji:') ? (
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
                              { id: 'brain', emoji: '🧠' }
                            ];
                            return avatars.find(a => a.id === emojiId)?.emoji || user.full_name?.[0] || 'U';
                          })()}
                        </span>
                      ) : (
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      )
                    ) : (
                      user?.full_name?.[0] || 'U'
                    )}
                  </div>
                  <span className="max-w-[120px] truncate hidden sm:inline">{user?.full_name || 'User'}</span>
                </div>
              </Button>
            </Link>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-white hover:bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              size="sm"
            >
              Logout
            </Button>

            {/* Priority buttons - always visible */}
            <Link to={createPageUrl('PracticeExams')} data-tour="practice-exams">
              <Button className="bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                <BookOpen className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Practice Exams</span>
              </Button>
            </Link>

            {/* Hidden on mobile */}
            <div className="hidden lg:contents">
              <Link to={createPageUrl('Scenarios')} data-tour="scenarios">
                <Button className="bg-amber-500 hover:bg-amber-600 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <ChefHat className="w-4 h-4 mr-2" />
                  Scenarios
                </Button>
              </Link>
              <Link to={createPageUrl('StudyPath')}>
                <Button className="bg-purple-500 hover:bg-purple-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Study Path
                </Button>
              </Link>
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
              <Link to={createPageUrl('TrainingFacility')}>
                <Button className="bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Our Facility
                </Button>
              </Link>
              <Link to={createPageUrl('SmartFridge')}>
                <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <Refrigerator className="w-4 h-4 mr-2" />
                  Smart Fridge
                </Button>
              </Link>
              <Link to={createPageUrl('TempChecker')} data-tour="temp-checker">
                <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold" size="sm">
                  <ThermometerSun className="w-4 h-4 mr-2" />
                  Temp Checker
                </Button>
              </Link>
              <Link to={createPageUrl('Flashcards')} data-tour="flashcards">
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
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Content Side */}
              <div className="bg-gradient-to-br from-[#5B21B6] to-purple-600 p-6 md:p-8 text-white flex flex-col justify-center order-2 md:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <ProgressRing progress={overallProgress} size={100} strokeWidth={8} color="teal" />
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-1">
                      {user ? `Welcome back, ${user.full_name || 'Future Manager'}!` : 'Welcome!'}
                    </h2>
                    <p className="text-purple-100 text-sm">
                      {overallProgress === 0 
                        ? "Ready to begin your journey?"
                        : overallProgress === 100
                        ? "All lessons complete!"
                        : `${Math.round(overallProgress)}% complete`}
                    </p>
                  </div>
                </div>
                
                <p className="text-purple-100 mb-6">
                  {overallProgress === 0 
                    ? "Start your ServSafe Manager certification training today and become a certified food safety professional."
                    : overallProgress === 100
                    ? "Amazing work! You've completed all lessons. Ready to download your certificate?"
                    : "Keep up the great work! You're making excellent progress towards certification."}
                </p>

                <div className="flex flex-wrap gap-3">
                  {overallProgress === 100 ? (
                    <Button 
                      onClick={handleDownloadCertificate}
                      disabled={isDownloadingCert}
                      className="bg-amber-400 text-black hover:bg-amber-500 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
                    >
                      {isDownloadingCert ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Download Certificate
                        </>
                      )}
                    </Button>
                  ) : null}
                  <Link to={createPageUrl(`WeekDetail?week=${getCurrentWeek()}`)}>
                    <Button className="bg-sky-400 text-black hover:bg-sky-500 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold">
                      {overallProgress === 0 ? 'Start Learning' : 'Continue Learning'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Image Side */}
              <div className="relative h-64 md:h-auto order-1 md:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80" 
                  alt="Professional chef in commercial kitchen"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5B21B6]/30 to-transparent" />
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

        {/* Your Goal Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mb-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-sky-50 to-purple-50">
              <div className="inline-flex items-center gap-2 bg-amber-400 border-2 border-black px-3 py-1 mb-4 w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Trophy className="w-4 h-4 text-black" />
                <span className="text-xs font-bold text-black">YOUR GOAL</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">
                ServSafe Manager Certification
              </h2>
              <p className="text-slate-600 mb-4">
                Complete the 5-week curriculum, pass your practice exams, and earn your official ServSafe Manager Certification. This is what you're working towards!
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Nationally recognized credential</span>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/3f2220af3_IMG_2448.jpeg"
                alt="ServSafe Manager Certification"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5B21B6]/20 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Gamification Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          {/* Streak Widget */}
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-3">
              <Flame className="w-8 h-8 text-white" />
              <div className="text-right">
                <div className="text-3xl font-bold text-white">{currentStreak}</div>
                <div className="text-xs text-white/80">day streak</div>
              </div>
            </div>
            <p className="text-sm text-white/90 mb-2">
              {currentStreak === 0 
                ? "Start your streak today!" 
                : currentStreak >= longestStreak
                ? "🔥 New record! Keep it up!"
                : `Best: ${longestStreak} days`}
            </p>
            <div className="text-xs text-white/70">
              Study daily to maintain your streak
            </div>
          </div>

          {/* Recent Badges */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-3">
              <Medal className="w-5 h-5 text-[#5B21B6]" />
              <h3 className="font-bold text-slate-800">Recent Badges</h3>
            </div>
            {recentBadges.length > 0 ? (
              <div className="space-y-2">
                {recentBadges.map(badge => {
                  const badgeConfig = BADGES.find(b => b.id === badge.badge_id);
                  const Icon = badgeConfig ? iconMap[badgeConfig.icon] || Award : Award;
                  return (
                    <div key={badge.id} className="flex items-center gap-2 p-2 bg-amber-50 border-2 border-amber-200">
                      <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center">
                        <Icon className="w-4 h-4 text-black" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">{badge.badge_name}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Complete lessons to earn badges!</p>
            )}
            <Link to={createPageUrl('Achievements')}>
              <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
                View All ({earnedBadges.length})
              </Button>
            </Link>
          </div>

          {/* Mini Leaderboard */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-800">Leaderboard</h3>
            </div>
            <div className="space-y-2">
              {leaderboard.slice(0, 3).map((entry, idx) => {
                const isCurrentUser = entry.email === user?.email;
                const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉';
                return (
                  <div 
                    key={entry.email} 
                    className={`flex items-center justify-between p-2 border-2 ${
                      isCurrentUser ? 'border-[#5B21B6] bg-purple-50' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-sm">{medal}</span>
                      <p className={`text-xs font-bold truncate ${isCurrentUser ? 'text-[#5B21B6]' : 'text-slate-800'}`}>
                        {entry.name || 'Anonymous'}
                        {isCurrentUser && ' (You)'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-500" />
                      <span className="text-xs font-bold">{entry.points}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link to={createPageUrl('Achievements')}>
              <Button variant="outline" size="sm" className="w-full mt-3 border-2 border-black text-xs">
                Full Rankings
              </Button>
            </Link>
          </div>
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
                <div key={week.week} className={index === 0 ? 'week-card-0' : ''}>
                  <WeekCard
                    week={week}
                    progress={progress}
                    isUnlocked={isUnlocked}
                    index={index}
                  />
                </div>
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
            <div className="relative bg-white border-4 border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="relative h-40 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80" 
                  alt="Study flashcards"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center gap-2 text-white">
                    <Brain className="w-6 h-6" />
                    <h3 className="text-lg font-bold">Practice Flashcards</h3>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-[#5B21B6] text-white">
                <p className="text-sm text-purple-100">
                  {totalCards} cards across 4 categories
                </p>
              </div>
            </div>
          </Link>

          <Link to={createPageUrl('Resources')}>
            <div className="relative bg-white border-4 border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
              <div className="relative h-40 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1606787366850-de6ba86b9412?w=800&q=80" 
                  alt="Study resources"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center gap-2 text-white">
                    <Lightbulb className="w-6 h-6" />
                    <h3 className="text-lg font-bold">Study Resources</h3>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-sky-400 text-black">
                <p className="text-sm text-black/80">
                  Infographics, checklists, and quick references
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
        </main>

        {/* Footer with Branding */}
        <footer className="bg-white border-t-4 border-black py-4 mt-12">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-center">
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
          </div>
        </footer>
        </div>
        );
        }