import React, { useEffect } from 'react';

export default function Layout({ children, currentPageName }) {
  // SEO configuration per page
  const seoConfig = {
    Landing: {
      title: 'ServSafe Manager Training | Pass Your Exam in 5 Weeks',
      description: 'Complete ServSafe Manager certification prep with interactive study tools, practice exams, and real-time safety guides. Study offline, track progress, earn badges. Free to start.'
    },
    Home: {
      title: 'Dashboard | ServSafe Manager Training',
      description: 'Your personalized ServSafe study dashboard with progress tracking, achievements, and daily safety tools.'
    },
    PracticeExams: {
      title: 'Practice Exams | ServSafe Manager Training',
      description: 'Take full 40-question ServSafe practice exams with instant feedback. Track your progress and pass with confidence.'
    },
    Achievements: {
      title: 'Achievements & Leaderboard | ServSafe Manager Training',
      description: 'View your badges, points, and ranking. Compete with other food safety managers.'
    }
  };

  const pageSEO = seoConfig[currentPageName] || {
    title: 'ServSafe Manager Training',
    description: 'Professional food safety training and certification prep'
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

  return <>{children}</>;
}