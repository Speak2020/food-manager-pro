import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Brain, RotateCcw, CheckCircle, XCircle, Sparkles, Calendar, TrendingUp } from 'lucide-react';
import { flashcards } from '@/components/curriculum/curriculumData';

// Spaced Repetition Algorithm (SM-2 inspired)
const calculateNextReview = (quality, currentInterval, easeFactor, consecutiveCorrect) => {
  // quality: 0 (wrong), 1 (hard), 2 (good), 3 (easy)
  let newEaseFactor = easeFactor;
  let newInterval = currentInterval;
  let newConsecutiveCorrect = consecutiveCorrect;

  if (quality === 0) {
    // Wrong answer - reset to beginning
    newInterval = 0;
    newConsecutiveCorrect = 0;
    newEaseFactor = Math.max(1.3, easeFactor - 0.2);
  } else {
    newConsecutiveCorrect += 1;
    newEaseFactor = Math.max(1.3, easeFactor + (0.1 - (3 - quality) * 0.08));

    if (newConsecutiveCorrect === 1) {
      newInterval = 1; // Review tomorrow
    } else if (newConsecutiveCorrect === 2) {
      newInterval = 3; // Review in 3 days
    } else {
      newInterval = Math.round(currentInterval * newEaseFactor);
    }
  }

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);

  return {
    interval_days: newInterval,
    ease_factor: newEaseFactor,
    consecutive_correct: newConsecutiveCorrect,
    next_review_date: nextReviewDate.toISOString()
  };
};

export default function SpacedRepetitionReview() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);

  const queryClient = useQueryClient();

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  const updateProgressMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.FlashcardProgress.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flashcardProgress'] });
    }
  });

  const createProgressMutation = useMutation({
    mutationFn: (data) => base44.entities.FlashcardProgress.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flashcardProgress'] });
    }
  });

  // Get all cards that are due for review
  const getDueCards = () => {
    const now = new Date();
    const allCards = Object.entries(flashcards).flatMap(([category, cards]) => 
      cards.map(card => ({ ...card, category }))
    );

    const dueCards = allCards.filter(card => {
      const progress = flashcardProgress.find(p => p.card_id === card.id);
      
      if (!progress) return true; // New cards are always due
      
      if (!progress.next_review_date) return true;
      
      const nextReview = new Date(progress.next_review_date);
      return now >= nextReview;
    });

    return dueCards;
  };

  const dueCards = getDueCards();
  const currentCard = dueCards[currentCardIndex];

  const handleResponse = async (quality) => {
    if (!currentCard) return;

    const existingProgress = flashcardProgress.find(p => p.card_id === currentCard.id);
    
    const currentInterval = existingProgress?.interval_days || 0;
    const currentEase = existingProgress?.ease_factor || 2.5;
    const currentConsecutive = existingProgress?.consecutive_correct || 0;

    const srsData = calculateNextReview(quality, currentInterval, currentEase, currentConsecutive);

    const updateData = {
      ...srsData,
      times_reviewed: (existingProgress?.times_reviewed || 0) + 1,
      last_reviewed: new Date().toISOString(),
      mastery_level: quality === 0 ? 'needs_review' : 
                     srsData.consecutive_correct >= 3 ? 'known' : 'learning'
    };

    if (existingProgress) {
      await updateProgressMutation.mutateAsync({
        id: existingProgress.id,
        data: updateData
      });
    } else {
      await createProgressMutation.mutateAsync({
        card_id: currentCard.id,
        category: currentCard.category,
        ...updateData
      });
    }

    setSessionStats(prev => ({
      correct: quality > 0 ? prev.correct + 1 : prev.correct,
      total: prev.total + 1
    }));

    setShowAnswer(false);

    if (currentCardIndex + 1 >= dueCards.length) {
      setSessionComplete(true);
    } else {
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  const resetSession = () => {
    setCurrentCardIndex(0);
    setShowAnswer(false);
    setSessionStats({ correct: 0, total: 0 });
    setSessionComplete(false);
  };

  if (dueCards.length === 0) {
    return (
      <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center">
        <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
        <h3 className="text-xl font-bold mb-2">All Caught Up! 🎉</h3>
        <p className="text-slate-600 mb-4">
          No flashcards are due for review right now. Great work on staying consistent!
        </p>
        <p className="text-sm text-slate-500">
          Check back later or complete more lessons to unlock new cards.
        </p>
      </div>
    );
  }

  if (sessionComplete) {
    const accuracy = sessionStats.total > 0 ? (sessionStats.correct / sessionStats.total) * 100 : 0;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center"
      >
        <Trophy className="w-16 h-16 mx-auto mb-4 text-amber-500" />
        <h3 className="text-2xl font-bold mb-2">Session Complete!</h3>
        <p className="text-slate-600 mb-6">
          You reviewed {sessionStats.total} card{sessionStats.total !== 1 ? 's' : ''} with {accuracy.toFixed(0)}% accuracy
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-green-50 border-2 border-green-500">
            <div className="text-3xl font-bold text-green-600">{sessionStats.correct}</div>
            <div className="text-sm text-green-700">Correct</div>
          </div>
          <div className="p-4 bg-slate-50 border-2 border-slate-300">
            <div className="text-3xl font-bold text-slate-600">{sessionStats.total}</div>
            <div className="text-sm text-slate-700">Total</div>
          </div>
        </div>

        <Button
          onClick={resetSession}
          className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Review Again
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-slate-700">
            Card {currentCardIndex + 1} of {dueCards.length}
          </span>
          <span className="text-xs text-slate-500">
            {sessionStats.correct}/{sessionStats.total} correct this session
          </span>
        </div>
        <div className="w-full h-3 bg-slate-200 border-2 border-black">
          <div 
            className="h-full bg-[#2E0854] transition-all duration-300"
            style={{ width: `${((currentCardIndex + 1) / dueCards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCard.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] min-h-[300px] flex flex-col justify-center cursor-pointer"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          <div className="text-center">
            <div className="inline-block px-3 py-1 bg-sky-400 border-2 border-black text-xs font-bold mb-4">
              {currentCard.category.toUpperCase()}
            </div>
            
            <AnimatePresence mode="wait">
              {!showAnswer ? (
                <motion.div
                  key="front"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Brain className="w-12 h-12 mx-auto mb-4 text-[#2E0854]" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    {currentCard.front}
                  </h3>
                  <p className="text-sm text-slate-500">Click to reveal answer</p>
                </motion.div>
              ) : (
                <motion.div
                  key="back"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-amber-500" />
                  <p className="text-lg text-slate-700 leading-relaxed">
                    {currentCard.back}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Response Buttons */}
      {showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-4"
        >
          <Button
            onClick={() => handleResponse(0)}
            className="bg-red-500 hover:bg-red-600 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold h-auto py-4"
          >
            <XCircle className="w-5 h-5 mr-2" />
            <div className="text-left">
              <div className="font-bold">Wrong</div>
              <div className="text-xs opacity-80">Review tomorrow</div>
            </div>
          </Button>

          <Button
            onClick={() => handleResponse(2)}
            className="bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold h-auto py-4"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            <div className="text-left">
              <div className="font-bold">Correct</div>
              <div className="text-xs opacity-80">Increasing interval</div>
            </div>
          </Button>
        </motion.div>
      )}
    </div>
  );
}

function Trophy({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}