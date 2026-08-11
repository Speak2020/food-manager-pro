import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Brain, Bug, Thermometer, ListChecks, BookOpen,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import FlashcardDeck from '@/components/study/FlashcardDeck';
import { flashcards } from '@/components/curriculum/curriculumData';
import { FlashcardsSkeleton } from '@/components/ui/skeleton-screens';
import { calculateNextReview, masteryLevelToQuality, computeMasteryLevel } from '@/components/study/srsAlgorithm';
import { recordStudyActivity } from '@/components/gamification/streakService';

const categories = [
  { id: 'pathogens', name: 'Big 6 Pathogens', icon: Bug, color: 'red' },
  { id: 'temperatures', name: 'Temperatures', icon: Thermometer, color: 'orange' },
  { id: 'procedures', name: 'Procedures', icon: ListChecks, color: 'blue' },
  { id: 'definitions', name: 'Definitions', icon: BookOpen, color: 'purple' }
];

const colorStyles = {
  red: { bg: 'bg-[#5B21B6]', text: 'text-white', border: 'border-black border-4' },
  orange: { bg: 'bg-sky-400', text: 'text-black', border: 'border-black border-4' },
  blue: { bg: 'bg-sky-400', text: 'text-black', border: 'border-black border-4' },
  purple: { bg: 'bg-[#5B21B6]', text: 'text-white', border: 'border-black border-4' }
};

export default function Flashcards() {
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  const updateProgressMutation = useMutation({
    mutationFn: async ({ cardId, masteryLevel }) => {
      const { createWithOfflineSupport, updateWithOfflineSupport } = await import('@/components/utils/offlineSync');
      const existing = flashcardProgress.find(p => p.card_id === cardId);
      const mastered = masteryLevel === 'known'; // Keep mastered field in sync

      // Compute SM-2 spaced-repetition scheduling fields so cards resurface for review
      const quality = masteryLevelToQuality(masteryLevel);
      const srs = calculateNextReview(
        quality,
        existing?.interval_days || 0,
        existing?.ease_factor || 2.5,
        existing?.consecutive_correct || 0
      );
      const finalMastery = computeMasteryLevel(quality, srs.consecutive_correct);

      if (existing) {
        return updateWithOfflineSupport('FlashcardProgress', existing.id, {
          mastery_level: finalMastery,
          mastered: finalMastery === 'known',
          times_reviewed: (existing.times_reviewed || 0) + 1,
          last_reviewed: new Date().toISOString(),
          ease_factor: srs.ease_factor,
          interval_days: srs.interval_days,
          consecutive_correct: srs.consecutive_correct,
          next_review_date: srs.next_review_date
        });
      } else {
        return createWithOfflineSupport('FlashcardProgress', {
          card_id: cardId,
          category: selectedCategory,
          mastery_level: finalMastery,
          mastered: finalMastery === 'known',
          times_reviewed: 1,
          last_reviewed: new Date().toISOString(),
          ease_factor: srs.ease_factor,
          interval_days: srs.interval_days,
          consecutive_correct: srs.consecutive_correct,
          next_review_date: srs.next_review_date
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flashcardProgress'] });
      // Record study activity so streak tracking activates when flashcards are reviewed
      recordStudyActivity().catch(e => console.error('Failed to record streak activity:', e));
    }
  });

  const handleMastered = (cardId, masteryLevel) => {
    updateProgressMutation.mutate({ cardId, masteryLevel });
  };

  const getMasteredCount = (categoryId) => {
    const categoryCards = flashcards[categoryId] || [];
    return flashcardProgress.filter(
      p => categoryCards.some(c => c.id === p.card_id) && (p.mastery_level === 'known' || p.mastered)
    ).length;
  };

  const getMasteryStats = (categoryId) => {
    const categoryCards = flashcards[categoryId] || [];
    const stats = { known: 0, learning: 0, needs_review: 0 };
    
    categoryCards.forEach(card => {
      const progress = flashcardProgress.find(p => p.card_id === card.id);
      if (progress) {
        const level = progress.mastery_level || (progress.mastered ? 'known' : 'needs_review');
        stats[level] = (stats[level] || 0) + 1;
      } else {
        stats.needs_review++;
      }
    });
    
    return stats;
  };

  React.useEffect(() => {
    if (selectedCategory) {
      // Track flashcard session start
      base44.entities.AnalyticsEvent.create({
        event_type: 'flashcard_session_started',
        metadata: { category: selectedCategory }
      }).catch(e => console.error('Failed to track:', e));
    }
  }, [selectedCategory]);

  if (selectedCategory) {
    const cards = flashcards[selectedCategory] || [];
    const category = categories.find(c => c.id === selectedCategory);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        <header className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Categories
            </button>
            
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${colorStyles[category.color].bg} flex items-center justify-center`}>
                <category.icon className={`w-6 h-6 ${colorStyles[category.color].text}`} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">{category.name}</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {getMasteredCount(selectedCategory)} of {cards.length} mastered
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Mastery Summary */}
          <div className="mb-6 p-4 bg-white dark:bg-slate-800 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-3">Mastery Progress</h3>
            <div className="flex gap-4">
              {(() => {
                const stats = getMasteryStats(selectedCategory);
                return (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-400 border-2 border-black" />
                      <span className="text-sm dark:text-slate-200"><span className="font-bold">{stats.needs_review}</span> Need Review</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-amber-400 border-2 border-black" />
                      <span className="text-sm dark:text-slate-200"><span className="font-bold">{stats.learning}</span> Learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-400 border-2 border-black" />
                      <span className="text-sm dark:text-slate-200"><span className="font-bold">{stats.known}</span> Known</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
          
          <FlashcardDeck
            cards={cards}
            category={selectedCategory}
            onMastered={handleMastered}
            progressData={flashcardProgress}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--celestial-gray))]">
      <header className="bg-white border-b-2 sm:border-b-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-3 sm:mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-800">Flashcards</h1>
              <p className="text-xs sm:text-sm text-slate-500">Master key concepts through practice</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {categories.map((category, index) => {
            const cards = flashcards[category.id] || [];
            const mastered = getMasteredCount(category.id);
            const progress = cards.length > 0 ? (mastered / cards.length) * 100 : 0;
            const style = colorStyles[category.color];

            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 sm:p-6 ${style.border} ${style.bg} text-left hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
              >
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-white flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                    <category.icon className={`w-5 h-5 sm:w-6 sm:h-6 text-black`} />
                  </div>
                  {progress === 100 && (
                    <Badge className="bg-sky-400 text-black border-2 border-black font-bold text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      <span className="hidden xs:inline">Mastered</span>
                      <span className="xs:hidden">✓</span>
                    </Badge>
                  )}
                </div>

                <h3 className={`text-base sm:text-lg font-bold mb-1 ${style.text} leading-tight`}>{category.name}</h3>
                <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${style.text}`}>{cards.length} cards</p>

                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm">
                    <span className={`font-medium ${style.text}`}>{mastered}</span>
                    <span className="text-slate-400"> / {cards.length}</span>
                  </div>
                  <div className="w-12 sm:w-16 h-1.5 sm:h-2 bg-white rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${style.text.replace('text', 'bg')}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Overall Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 sm:mt-8 p-4 sm:p-6 bg-white border-2 sm:border-4 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="font-bold text-slate-800 mb-3 sm:mb-4 text-sm sm:text-base">Overall Progress</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4">
            <div className="text-center p-3 sm:p-4 bg-green-100 border-2 border-black">
              <div className="text-2xl sm:text-3xl font-bold text-green-700">
                {flashcardProgress.filter(p => p.mastery_level === 'known' || p.mastered).length}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-bold">Known</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-amber-100 border-2 border-black">
              <div className="text-2xl sm:text-3xl font-bold text-amber-700">
                {flashcardProgress.filter(p => p.mastery_level === 'learning').length}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-bold">Learning</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-red-100 border-2 border-black">
              <div className="text-2xl sm:text-3xl font-bold text-red-700">
                {Object.values(flashcards).flat().length - flashcardProgress.filter(p => p.mastery_level === 'known' || p.mastery_level === 'learning' || p.mastered).length}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-bold">Need Review</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-slate-100 border-2 border-black col-span-2 sm:col-span-1">
              <div className="text-2xl sm:text-3xl font-bold text-slate-800">
                {Object.values(flashcards).flat().length}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-bold">Total Cards</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-sky-100 border-2 border-black col-span-2 sm:col-span-1 md:col-span-1">
              <div className="text-2xl sm:text-3xl font-bold text-sky-700">
                {flashcardProgress.reduce((sum, p) => sum + (p.times_reviewed || 0), 0)}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-bold">Total Reviews</div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}