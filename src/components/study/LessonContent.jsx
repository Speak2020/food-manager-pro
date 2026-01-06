import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, BookOpen, ChevronRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { POINTS } from '@/components/gamification/pointsConfig';

export default function LessonContent({ topic, isCompleted, onComplete }) {
  const [showContent, setShowContent] = useState(true);
  const [showPoints, setShowPoints] = useState(false);
  const queryClient = useQueryClient();

  const awardPointsMutation = useMutation({
    mutationFn: (data) => base44.entities.UserPoints.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userPoints'] });
      setShowPoints(true);
      setTimeout(() => setShowPoints(false), 3000);
    }
  });

  const handleComplete = async () => {
    if (!isCompleted) {
      await awardPointsMutation.mutateAsync({
        action_type: 'lesson_complete',
        points_earned: POINTS.LESSON_COMPLETE,
        related_id: topic.id
      });
    }
    onComplete(topic.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
    >
      <div 
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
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
            <h3 className="font-semibold text-slate-800">{topic.title}</h3>
            <p className="text-sm text-slate-500">{topic.description}</p>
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
            <div className="prose prose-slate prose-sm max-w-none">
              <ReactMarkdown>{topic.content}</ReactMarkdown>
            </div>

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
                  className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Mark as Complete
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}