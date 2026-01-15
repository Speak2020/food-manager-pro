import React, { useEffect } from 'react';

export default function Layout({ children, currentPageName }) {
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
      title: 'Achievements & Leaderboard | Food Manager Pro',
      description: 'View your badges, points, and ranking. Compete with other food safety managers.'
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

  return <>{children}</>;
}