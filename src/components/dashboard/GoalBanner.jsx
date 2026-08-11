import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, Award, Target } from 'lucide-react';
import { curriculumData } from '@/components/curriculum/curriculumData';

export default function GoalBanner({ completedLessons, overallProgress }) {
  if (completedLessons > 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="mb-6 sm:mb-8 md:mb-12 bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-50 border-4 sm:border-[6px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sm:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative">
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
            Complete the {curriculumData.length}-week curriculum, pass your practice exams, and earn your official ServSafe Manager Certification. <span className="text-amber-700 font-bold">This is what you're working towards!</span>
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
          {overallProgress > 0 && overallProgress < 100 && (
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
          )}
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
  );
}