import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProgressRing from '@/components/dashboard/ProgressRing';
import { curriculumData } from '@/components/curriculum/curriculumData';
import { base44 } from '@/api/base44Client';

export default function WelcomeHero({ user, overallProgress, completedLessons, totalLessons }) {
  const [isDownloadingCert, setIsDownloadingCert] = useState(false);

  const getCurrentWeek = () => {
    for (let i = 1; i <= 5; i++) {
      const weekData = curriculumData.find((w) => w.week === i);
      if (!weekData) continue;
      const weekLessons = weekData.topics.map((t) => t.id);
      // This is a simplified check - the parent passes proper studyProgress
      return i;
    }
    return 5;
  };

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 sm:mb-6 md:mb-8">
      <div className="bg-white border-2 sm:border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="relative bg-cover bg-center p-4 sm:p-6 md:p-8 text-white flex flex-col justify-center order-2 md:order-1" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80)' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#2E0854]/95 to-[#1e1b4b]/95" />
            <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
              <ProgressRing progress={overallProgress} size={80} strokeWidth={6} color="teal" className="sm:w-[100px]" />
              <div className="text-center sm:text-left flex-1">
                <p className="text-purple-200 text-sm sm:text-base mb-2">Welcome back,</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
                  {user?.full_name || 'Manager'}
                </h2>
                {overallProgress === 0 ? (
                  <div className="bg-sky-400 border-2 border-black px-4 py-2 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-black font-bold text-sm">🚀 Ready to begin? Start with Week 1, Lesson 1</p>
                  </div>
                ) : overallProgress === 100 ? (
                  <div className="bg-green-400 border-2 border-black px-4 py-2 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-black font-bold text-sm">🎉 Curriculum complete! Ready for practice exams?</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-purple-100">
                      <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                      <p className="text-sm">
                        Your next step: <span className="font-bold text-sky-300">Week {getCurrentWeek()}</span>
                      </p>
                    </div>
                    <p className="text-purple-200 text-xs">
                      {Math.round(overallProgress)}% complete • {completedLessons} of {totalLessons} lessons done
                    </p>
                  </div>
                )}
              </div>
            </div>

            <p className="relative z-10 text-purple-100 text-sm sm:text-base mb-4 sm:mb-6 text-center sm:text-left">
              {overallProgress === 0
                ? "Your complete ServSafe Manager certification training starts here. Let's master food safety together, one lesson at a time."
                : overallProgress === 100
                ? "Outstanding! All curriculum complete. Now solidify your knowledge with practice exams before the real test."
                : "Keep up the great work! You're making excellent progress towards ServSafe Manager certification."}
            </p>

            <div className="relative z-10 flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 items-center sm:items-start">
              {overallProgress === 100 ? (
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
                    {isDownloadingCert ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Download Certificate
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <Link to={createPageUrl(`WeekDetail?week=${getCurrentWeek()}`)} className="w-full sm:w-auto">
                  <Button className="bg-[#2E0854] text-white hover:bg-[#1e1b4b] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold text-sm w-full min-h-11" size="sm">
                    {overallProgress === 0 ? 'Start Learning' : 'Continue Learning'}
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                  </Button>
                </Link>
              )}
            </div>
          </div>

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
  );
}