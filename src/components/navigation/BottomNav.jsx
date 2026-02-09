import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Home, BookOpen, Brain, Lightbulb } from 'lucide-react';
import { navStackManager } from '@/components/mobile/NavigationStackManager';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: 'Home', tab: 'Home' },
    { icon: BookOpen, label: 'Exams', path: 'PracticeExams', tab: 'PracticeExams' },
    { icon: Brain, label: 'Cards', path: 'Flashcards', tab: 'Flashcards' },
    { icon: Lightbulb, label: 'Resources', path: 'Resources', tab: 'Resources' }
  ];
  
  const currentPath = location.pathname.split('/').pop() || 'Home';
  const activeTab = navItems.find(item => currentPath.startsWith(item.path))?.tab || 'Home';

  useEffect(() => {
    navStackManager.setCurrentTab(activeTab);
  }, [activeTab]);
  
  const isActive = (tab) => {
    return activeTab === tab;
  };

  const handleTabClick = (e, item) => {
    e.preventDefault();
    
    if (isActive(item.tab)) {
      // Reset to root if already active
      navStackManager.reset(item.tab);
      navigate(createPageUrl(item.path), { replace: true });
    } else {
      // Switch to different tab
      navStackManager.setCurrentTab(item.tab);
      navigate(createPageUrl(item.path));
    }
  };
  
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t-4 border-black z-50 safe-area-bottom">
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.tab);
          
          return (
            <button
              key={item.path}
              onClick={(e) => handleTabClick(e, item)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                active 
                  ? 'bg-[#2E0854] text-white' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}