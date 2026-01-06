import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Check, X, ChevronLeft, ChevronRight, Shuffle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { awardPointsSafely } from '@/components/gamification/pointsService';

export default function FlashcardDeck({ cards, category, onMastered }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState(cards);
  const [showPoints, setShowPoints] = useState(false);
  const [isAwarding, setIsAwarding] = useState(false);
  const queryClient = useQueryClient();

  const currentCard = shuffledCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
    }, 200);
  };

  const handleShuffle = () => {
    const shuffled = [...shuffledCards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleMastered = async (mastered) => {
    if (isAwarding) return;
    
    if (mastered && onMastered) {
      setIsAwarding(true);
      try {
        const result = await awardPointsSafely('flashcard_mastered', currentCard.id);
        
        if (result.success) {
          queryClient.invalidateQueries({ queryKey: ['userPoints'] });
          setShowPoints(true);
          setTimeout(() => setShowPoints(false), 3000);
        }
        onMastered(currentCard.id, mastered);
      } catch (e) {
        console.error('Failed to award points:', e);
      } finally {
        setIsAwarding(false);
      }
    } else if (onMastered) {
      onMastered(currentCard.id, mastered);
    }
    handleNext();
  };

  const categoryColors = {
    pathogens: "bg-[#5B21B6]",
    temperatures: "bg-sky-400",
    procedures: "bg-sky-400",
    definitions: "bg-[#5B21B6]"
  };

  return (
    <div className="flex flex-col items-center">
      {showPoints && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-2 bg-amber-400 border-2 border-black px-4 py-2"
        >
          <Zap className="w-5 h-5" />
          <span className="font-bold">+{POINTS.FLASHCARD_MASTERED} points!</span>
        </motion.div>
      )}
      
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-6">
        {shuffledCards.map((_, idx) => (
          <div
            key={idx}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentIndex ? 'w-6 bg-slate-800' : 'bg-slate-300'
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <div 
        className="relative w-full max-w-md h-64 cursor-pointer perspective-1000"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          className="w-full h-full relative preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div 
            className={`absolute inset-0 ${categoryColors[category]} ${category === 'temperatures' || category === 'procedures' ? 'text-black' : 'text-white'} p-6 flex flex-col items-center justify-center border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] backface-hidden`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-xs uppercase tracking-wider mb-4 opacity-70">{category}</p>
            <h3 className="text-2xl font-bold text-center">{currentCard?.front}</h3>
            <p className="text-sm mt-4 opacity-70">Tap to flip</p>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 bg-white p-6 flex flex-col items-center justify-center border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <p className="text-slate-600 text-center leading-relaxed">{currentCard?.back}</p>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mt-6">
        <Button variant="outline" size="icon" onClick={handlePrev}>
          <ChevronLeft className="w-5 h-5" />
        </Button>
        
        <Button 
          className="bg-white text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
          onClick={() => handleMastered(false)}
        >
          <X className="w-4 h-4 mr-2" />
          Still Learning
        </Button>
        
        <Button 
          className="bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
          onClick={() => handleMastered(true)}
        >
          <Check className="w-4 h-4 mr-2" />
          Got It!
        </Button>
        
        <Button variant="outline" size="icon" onClick={handleNext}>
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <Button variant="ghost" className="mt-4" onClick={handleShuffle}>
        <Shuffle className="w-4 h-4 mr-2" />
        Shuffle Deck
      </Button>

      <p className="text-sm text-slate-500 mt-2">
        Card {currentIndex + 1} of {shuffledCards.length}
      </p>
    </div>
  );
}