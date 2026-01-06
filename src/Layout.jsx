import React from 'react';
import { Helmet } from 'react-helmet';

export default function Layout({ children, currentPageName }) {
  // SEO configuration per page
  const seoConfig = {
    Landing: {
      title: 'ServSafe Manager Training | Pass Your Exam in 5 Weeks',
      description: 'Complete ServSafe Manager certification prep with interactive study tools, practice exams, and real-time safety guides. Study offline, track progress, earn badges. Free to start.',
      keywords: 'ServSafe Manager, ServSafe certification, food safety training, restaurant manager training, food handler certification, ServSafe practice test, food safety exam prep',
      ogType: 'website'
    },
    Home: {
      title: 'Dashboard | ServSafe Manager Training',
      description: 'Your personalized ServSafe study dashboard with progress tracking, achievements, and daily safety tools.',
      ogType: 'website'
    },
    PracticeExams: {
      title: 'Practice Exams | ServSafe Manager Training',
      description: 'Take full 40-question ServSafe practice exams with instant feedback. Track your progress and pass with confidence.',
      ogType: 'website'
    },
    Achievements: {
      title: 'Achievements & Leaderboard | ServSafe Manager Training',
      description: 'View your badges, points, and ranking. Compete with other food safety managers.',
      ogType: 'website'
    }
  };

  const pageSEO = seoConfig[currentPageName] || {
    title: 'ServSafe Manager Training',
    description: 'Professional food safety training and certification prep',
    ogType: 'website'
  };

  const canonicalUrl = `https://servsafe-training.base44.com/${currentPageName.toLowerCase()}`;

  return (
    <>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageSEO.title}</title>
        <meta name="title" content={pageSEO.title} />
        <meta name="description" content={pageSEO.description} />
        {pageSEO.keywords && <meta name="keywords" content={pageSEO.keywords} />}
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content={pageSEO.ogType} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageSEO.title} />
        <meta property="og:description" content={pageSEO.description} />
        <meta property="og:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={canonicalUrl} />
        <meta property="twitter:title" content={pageSEO.title} />
        <meta property="twitter:description" content={pageSEO.description} />
        <meta property="twitter:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg" />

        {/* Canonical */}
        <link rel="canonical" href={canonicalUrl} />

        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="Speak Life Learning Academy" />
      </Helmet>
      
      {children}
    </>
  );
}