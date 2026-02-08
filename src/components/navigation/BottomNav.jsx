import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Home, BookOpen, Brain, Lightbulb } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: 'Home' },
    { icon: BookOpen, label: 'Exams', path: 'PracticeExams' },
    { icon: Brain, label: 'Cards', path: 'Flashcards' },
    { icon: Lightbulb, label: 'Resources', path: 'Resources' }
  ];
  
  const isActive = (path) => {
    const currentPath = location.pathname.split('/').pop();
    return currentPath === path || (currentPath === '' && path === 'Home');
  };
  
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-4 border-black z-50 safe-area-bottom">
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={createPageUrl(item.path)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                active 
                  ? 'bg-[#2E0854] text-white' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-bold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}