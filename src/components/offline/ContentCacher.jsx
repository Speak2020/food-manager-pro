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

  return null;
}