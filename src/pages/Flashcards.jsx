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
    mutationFn: async ({ cardId, mastered }) => {
      const { createWithOfflineSupport, updateWithOfflineSupport } = await import('@/components/utils/offlineSync');
      const existing = flashcardProgress.find(p => p.card_id === cardId);
      if (existing) {
        return updateWithOfflineSupport('FlashcardProgress', existing.id, {
          mastered,
          times_reviewed: (existing.times_reviewed || 0) + 1,
          last_reviewed: new Date().toISOString()
        });
      } else {
        return createWithOfflineSupport('FlashcardProgress', {
          card_id: cardId,
          category: selectedCategory,
          mastered,
          times_reviewed: 1,
          last_reviewed: new Date().toISOString()
        });
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['flashcardProgress'] })
  });

  const handleMastered = (cardId, mastered) => {
    updateProgressMutation.mutate({ cardId, mastered });
  };

  const getMasteredCount = (categoryId) => {
    const categoryCards = flashcards[categoryId] || [];
    return flashcardProgress.filter(
      p => categoryCards.some(c => c.id === p.card_id) && p.mastered
    ).length;
  };

  if (selectedCategory) {
    const cards = flashcards[selectedCategory] || [];
    const category = categories.find(c => c.id === selectedCategory);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
        <header className="bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Categories
            </button>
            
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${colorStyles[category.color].bg} flex items-center justify-center`}>
                <category.icon className={`w-6 h-6 ${colorStyles[category.color].text}`} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">{category.name}</h1>
                <p className="text-sm text-slate-500">
                  {getMasteredCount(selectedCategory)} of {cards.length} mastered
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <FlashcardDeck
            cards={cards}
            category={selectedCategory}
            onMastered={handleMastered}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Flashcards</h1>
              <p className="text-sm text-slate-500">Master key concepts through practice</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                className={`p-6 ${style.border} ${style.bg} text-left hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-white flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                    <category.icon className={`w-6 h-6 text-black`} />
                  </div>
                  {progress === 100 && (
                    <Badge className="bg-sky-400 text-black border-2 border-black font-bold">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Mastered
                    </Badge>
                  )}
                </div>

                <h3 className={`text-lg font-bold mb-1 ${style.text}`}>{category.name}</h3>
                <p className={`text-sm mb-4 ${style.text}`}>{cards.length} cards</p>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className={`font-medium ${style.text}`}>{mastered}</span>
                    <span className="text-slate-400"> / {cards.length} mastered</span>
                  </div>
                  <div className="w-16 h-2 bg-white rounded-full overflow-hidden">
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
          className="mt-8 p-6 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="font-bold text-slate-800 mb-4">Overall Progress</h3>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#5B21B6]">
                {flashcardProgress.filter(p => p.mastered).length}
              </div>
              <div className="text-sm text-slate-500">Cards Mastered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-800">
                {Object.values(flashcards).flat().length}
              </div>
              <div className="text-sm text-slate-500">Total Cards</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sky-600">
                {flashcardProgress.reduce((sum, p) => sum + (p.times_reviewed || 0), 0)}
              </div>
              <div className="text-sm text-slate-500">Total Reviews</div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}