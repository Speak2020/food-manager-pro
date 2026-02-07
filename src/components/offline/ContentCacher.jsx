import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';
import { examQuestions } from '@/components/exams/examQuestions';
import { storeStudyMaterial, cacheImage, initDB } from '@/components/utils/indexedDBStorage';
import { Button } from '@/components/ui/button';
import { Download, Check, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContentCacher() {
  const [caching, setCaching] = useState(false);
  const [cached, setCached] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkCachedContent();
  }, []);

  const checkCachedContent = async () => {
    try {
      await initDB();
      const hasCurriculum = localStorage.getItem('servsafe_curriculum_cached');
      setCached(!!hasCurriculum);
    } catch (e) {
      console.error('Failed to check cached content:', e);
    }
  };

  const cacheAllContent = async () => {
    setCaching(true);
    setError(null);
    setProgress(0);

    try {
      await initDB();

      // Cache curriculum data
      setProgress(10);
      await storeStudyMaterial('curriculum', 'curriculum', curriculumData);

      // Cache flashcards
      setProgress(20);
      await storeStudyMaterial('flashcards', 'flashcards', flashcards);

      // Cache exam questions
      setProgress(30);
      await storeStudyMaterial('examQuestions', 'exams', examQuestions);

      // Fetch and cache user progress
      setProgress(40);
      const [studyProgress, quizScores, flashcardProgress, practiceExams, userPoints, badges] = 
        await Promise.all([
          base44.entities.StudyProgress.list(),
          base44.entities.QuizScore.list(),
          base44.entities.FlashcardProgress.list(),
          base44.entities.PracticeExam.list(),
          base44.entities.UserPoints.list(),
          base44.entities.UserBadge.list()
        ]);

      setProgress(60);
      await storeStudyMaterial('studyProgress', 'progress', studyProgress);
      await storeStudyMaterial('quizScores', 'progress', quizScores);
      await storeStudyMaterial('flashcardProgress', 'progress', flashcardProgress);
      await storeStudyMaterial('practiceExams', 'progress', practiceExams);
      await storeStudyMaterial('userPoints', 'progress', userPoints);
      await storeStudyMaterial('badges', 'progress', badges);

      setProgress(75);

      // Cache critical images
      const imagesToCache = [
        'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg',
        'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/663c735fe_blue.png',
        'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/3f2220af3_IMG_2448.jpeg'
      ];

      for (const imageUrl of imagesToCache) {
        try {
          const response = await fetch(imageUrl);
          const blob = await response.blob();
          await cacheImage(imageUrl, blob);
        } catch (e) {
          console.warn('Failed to cache image:', imageUrl, e);
        }
      }

      setProgress(100);

      // Mark as cached in localStorage
      localStorage.setItem('servsafe_curriculum_cached', 'true');
      localStorage.setItem('servsafe_last_cache', new Date().toISOString());

      setCached(true);
      setCaching(false);
    } catch (e) {
      console.error('Failed to cache content:', e);
      setError(e.message);
      setCaching(false);
    }
  };

  return (
    <AnimatePresence>
      {!cached && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-sky-50 to-blue-50 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-sky-400 border-2 border-black flex items-center justify-center flex-shrink-0">
              <Download className="w-6 h-6 text-black" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800 mb-2">Enable Offline Study Mode</h3>
              <p className="text-sm text-slate-600 mb-4">
                Download all study materials to your device. Study anywhere, even without internet!
              </p>

              {error && (
                <div className="bg-red-50 border-2 border-red-600 p-3 mb-4 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {caching && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Downloading...</span>
                    <span className="text-sm font-bold text-slate-800">{progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 border-2 border-black">
                    <div 
                      className="h-full bg-sky-400 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              <Button
                onClick={cacheAllContent}
                disabled={caching}
                className="bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                size="sm"
              >
                {caching ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Download for Offline Use
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {cached && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border-2 border-green-600 p-4 mb-6 flex items-center gap-3"
        >
          <Check className="w-5 h-5 text-green-600" />
          <div className="flex-1">
            <p className="font-bold text-green-800 text-sm">Offline mode enabled</p>
            <p className="text-xs text-green-700">All study materials available offline</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}