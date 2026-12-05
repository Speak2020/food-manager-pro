import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Menu, BookOpen, Calendar, ChefHat, Target, UserX, Droplets, Refrigerator, ThermometerSun, Brain, Lightbulb, Users, Moon, Sun, ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import BottomNav from '@/components/navigation/BottomNav';
import RouteTransition from '@/components/mobile/RouteTransition';
import { navStackManager } from '@/components/mobile/NavigationStackManager';

export default function Layout({ children, currentPageName }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return saved === 'true';
      // Detect system theme preference if no user preference saved
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        // Not authenticated
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);
  // SEO configuration per page
  const seoConfig = {
    Landing: {
      title: 'Food Manager Pro | Pass ServSafe Manager in 5 Weeks',
      description: 'Complete ServSafe Manager certification prep with interactive study tools, practice exams, and real-time safety guides. Study offline, track progress, earn badges. Free to start.'
    },
    Home: {
      title: 'Dashboard | Food Manager Pro',
      description: 'Your personalized ServSafe Manager study dashboard with progress tracking, achievements, and daily safety tools.'
    },
    PracticeExams: {
      title: 'Practice Exams | Food Manager Pro',
      description: 'Take full 40-question ServSafe Manager practice exams with instant feedback. Track your progress and pass with confidence.'
    },
    Achievements: {
      title: 'Achievements | Food Manager Pro',
      description: 'View your badges, points, and personal progress in food safety training.'
    }
  };

  const pageSEO = seoConfig[currentPageName] || {
    title: 'Food Manager Pro',
    description: 'ServSafe Manager training and certification prep'
  };

  useEffect(() => {
    document.title = pageSEO.title;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = pageSEO.description;
  }, [currentPageName, pageSEO.title, pageSEO.description]);

  const handleLogout = () => {
    base44.auth.logout(createPageUrl('Landing'));
  };

  // Don't show nav on Landing or Intro pages
  const hideNav = ['Landing', 'Intro', 'Home'].includes(currentPageName);
  
  // Root pages for bottom nav tabs
  const rootPages = ['Home', 'PracticeExams', 'Flashcards', 'Resources'];
  const isRootPage = rootPages.includes(currentPageName);

  const handleBackClick = () => {
    const currentTab = navStackManager.getCurrentTab();
    const canGoBack = navStackManager.canGoBack(currentTab);
    
    if (canGoBack) {
      const previousPage = navStackManager.pop(currentTab);
      navigate(createPageUrl(previousPage));
    } else {
      navigate(-1);
    }
  };

  return (
    <>
      {!hideNav && user && (
        <header className="bg-white dark:bg-slate-800 border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] safe-area-top">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            {/* Mobile: Show back button on child pages, logo on root pages */}
            {isRootPage ? (
              <Link to={createPageUrl('Home')} className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                  <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
                    alt="Food Manager Pro"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden sm:block">
                  <h1 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">Food Manager Pro</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Food Safety Training</p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Button
                  onClick={handleBackClick}
                  variant="ghost"
                  size="sm"
                  className="md:hidden p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <Link to={createPageUrl('Home')} className="hidden md:flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                    <img
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
                      alt="Food Manager Pro"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">Food Manager Pro</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Food Safety Training</p>
                  </div>
                </Link>
                <h1 className="md:hidden font-bold text-sm text-slate-800 dark:text-slate-100">{currentPageName}</h1>
              </div>
            )}

              <Button
              onClick={() => setDarkMode(!darkMode)}
              variant="outline"
              size="icon"
              className="bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>

              <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold p-2" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-slate-800 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-h-[80vh] overflow-y-auto z-[60]">
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Home')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <ChefHat className="w-4 h-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('PracticeExams')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <BookOpen className="w-4 h-4" />
                    Practice Exams
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Flashcards')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Brain className="w-4 h-4" />
                    Flashcards
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('ScheduleExam')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Calendar className="w-4 h-4" />
                    Schedule Exam
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('StudyPath')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Target className="w-4 h-4" />
                    Study Path
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('StaffHealth')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <UserX className="w-4 h-4" />
                    Staff Health
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('SanitationStation')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Droplets className="w-4 h-4" />
                    Sanitation
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('SmartFridge')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Refrigerator className="w-4 h-4" />
                    Smart Fridge
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('TempChecker')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <ThermometerSun className="w-4 h-4" />
                    Temp Checker
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Resources')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <Lightbulb className="w-4 h-4" />
                    Resources
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={createPageUrl('Documentation')} className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-slate-100">
                    <FileText className="w-4 h-4" />
                    Documentation
                  </Link>
                </DropdownMenuItem>
                {user?.role === 'admin' && (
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
                )}
                <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 cursor-pointer text-red-600 font-bold">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      )}
      <RouteTransition>
        <div className={hideNav ? '' : 'pb-safe-mobile'}>
          {children}
        </div>
      </RouteTransition>
      {!hideNav && currentPageName !== 'Home' && user && <BottomNav />}
    </>
  );
}