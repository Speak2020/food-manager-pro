import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, BookOpen, ChevronRight, Zap, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';
import { useQueryClient } from '@tanstack/react-query';
import { awardPointsSafely } from '@/components/gamification/pointsService';
import { createWithOfflineSupport } from '@/components/utils/offlineSync';
import { recordStudyActivity } from '@/components/gamification/streakService';
import AITutorButton from './AITutorButton';
import { POINTS } from '@/components/gamification/pointsConfig';
import InteractiveLearning from '@/components/interactive/InteractiveLearning';

export default function LessonContent({ topic, isCompleted, onComplete }) {
  const [showContent, setShowContent] = useState(true);
  const [showPoints, setShowPoints] = useState(false);
  const [isAwarding, setIsAwarding] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    // Track lesson view
    if (showContent) {
      createWithOfflineSupport('AnalyticsEvent', {
        event_type: 'lesson_viewed',
        metadata: { lesson_id: topic.id, lesson_title: topic.title }
      }).catch(e => console.error('Failed to track view:', e));
    }
  }, [showContent, topic.id]);

  const handleComplete = async () => {
    if (isAwarding) return;
    
    if (!isCompleted) {
      setIsAwarding(true);
      try {
        const result = await awardPointsSafely('lesson_complete', topic.id);
        
        if (result.success) {
          queryClient.invalidateQueries({ queryKey: ['userPoints'] });
          setShowPoints(true);
          setTimeout(() => setShowPoints(false), 3000);
        }
        
        // Record study activity for streak
        await recordStudyActivity();

        // Track lesson completion for analytics
        try {
          await createWithOfflineSupport('AnalyticsEvent', {
            event_type: 'lesson_completed',
            metadata: { lesson_id: topic.id, lesson_title: topic.title }
          });
        } catch (e) {
          console.error('Failed to track analytics:', e);
        }
      } catch (e) {
        console.error('Failed to award points:', e);
      } finally {
        setIsAwarding(false);
      }
    }
    onComplete(topic.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-slate-800 border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
    >
      <div 
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
        onClick={() => setShowContent(!showContent)}
      >
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${isCompleted ? 'bg-sky-400' : 'bg-white'}`}>
            {isCompleted ? (
              <Check className="w-5 h-5 text-black" />
            ) : (
              <BookOpen className="w-5 h-5 text-black" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{topic.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{topic.description}</p>
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${showContent ? 'rotate-90' : ''}`} />
      </div>

      {showContent && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-slate-100"
        >
          <div className="p-5">
            <div className="prose prose-slate prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown>{topic.content}</ReactMarkdown>
            </div>

            {/* Interactive Learning Module */}
            {topic.interactive && (
              <div className="mt-6">
                <InteractiveLearning 
                  customQuiz={topic.interactive.quiz}
                  customHazards={topic.interactive.hazards}
                  customScenario={topic.interactive.scenario}
                />
              </div>
            )}

            <AITutorButton topic={topic} />

            {!isCompleted && (
              <div className="mt-6 pt-4 border-t border-slate-100">
                {showPoints && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-3 flex items-center justify-center gap-2 bg-amber-400 border-2 border-black px-4 py-2"
                  >
                    <Zap className="w-4 h-4" />
                    <span className="font-bold">+{POINTS.LESSON_COMPLETE} points!</span>
                  </motion.div>
                )}
                <Button 
                  onClick={handleComplete}
                  disabled={isAwarding}
                  className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Check className="w-4 h-4 mr-2" />
                  {isAwarding ? 'Saving...' : 'Mark as Complete'}
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}