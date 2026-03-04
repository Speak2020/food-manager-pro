import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Check, X, ChevronLeft, ChevronRight, Shuffle, Zap, Lightbulb, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { awardPointsSafely } from '@/components/gamification/pointsService';
import { base44 } from '@/api/base44Client';
import { POINTS } from '@/components/gamification/pointsConfig';

// Image mapping for flashcards based on content
const getCardImage = (cardId, front) => {
  // Pathogens
  if (cardId?.startsWith('p')) {
    return 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'; // Lab/science
  }
  // Temperatures
  if (cardId?.startsWith('t')) {
    if (front?.toLowerCase().includes('poultry')) return 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80';
    if (front?.toLowerCase().includes('ground')) return 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80';
    if (front?.toLowerCase().includes('fish')) return 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80';
    if (front?.toLowerCase().includes('cooling')) return 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80';
    return 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80'; // Thermometer
  }
  // Procedures
  if (cardId?.startsWith('pr')) {
    if (front?.toLowerCase().includes('hand')) return 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80';
    return 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80'; // Chef working
  }
  // Definitions
  return 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80'; // Restaurant kitchen
};

export default function FlashcardDeck({ cards, category, onMastered, progressData = [] }) {
  // Prioritize cards: needs_review > learning > known
  const prioritizedCards = useMemo(() => {
    const cardsByPriority = {
      needs_review: [],
      learning: [],
      known: []
    };
    
    cards.forEach(card => {
      const progress = progressData.find(p => p.card_id === card.id);
      const level = progress?.mastery_level || 'needs_review';
      cardsByPriority[level].push(card);
    });
    
    return [
      ...cardsByPriority.needs_review,
      ...cardsByPriority.learning,
      ...cardsByPriority.known
    ];
  }, [cards, progressData]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState(prioritizedCards);
  const [showPoints, setShowPoints] = useState(false);
  const [isAwarding, setIsAwarding] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [aiTip, setAiTip] = useState('');
  const [loadingTip, setLoadingTip] = useState(false);
  const queryClient = useQueryClient();

  const currentCard = shuffledCards[currentIndex];
  const cardImage = getCardImage(currentCard?.id, currentCard?.front);
  const currentProgress = progressData.find(p => p.card_id === currentCard?.id);
  const currentMasteryLevel = currentProgress?.mastery_level || 'needs_review';

  const handleNext = () => {
    setIsFlipped(false);
    setShowTip(false);
    setAiTip('');
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowTip(false);
    setAiTip('');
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

  const handleGetTip = async () => {
    if (loadingTip || aiTip) return;
    
    setLoadingTip(true);
    setShowTip(true);
    try {
      const tip = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe food safety expert helping students learn. 

Flashcard Question: ${currentCard.front}
Correct Answer: ${currentCard.back}
Category: ${category}

Provide a helpful memory tip or mnemonic (2-3 sentences) to help them remember this information for the ServSafe exam. Be practical and engaging.`,
        add_context_from_internet: false
      });
      setAiTip(tip);
    } catch (e) {
      setAiTip('Unable to generate tip. Please try again.');
    } finally {
      setLoadingTip(false);
    }
  };

  const handleMasteryLevel = async (masteryLevel) => {
    if (isAwarding) return;
    
    setIsAwarding(true);
    try {
      // Award points only when marking as "known"
      if (masteryLevel === 'known') {
        const result = await awardPointsSafely('flashcard_mastered', currentCard.id);
        if (result.success) {
          queryClient.invalidateQueries({ queryKey: ['userPoints'] });
          setShowPoints(true);
          setTimeout(() => setShowPoints(false), 3000);
        }
      }
      
      if (onMastered) {
        onMastered(currentCard.id, masteryLevel);
      }
    } catch (e) {
      console.error('Failed to update mastery:', e);
    } finally {
      setIsAwarding(false);
    }
    
    // Reset tip state
    setShowTip(false);
    setAiTip('');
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
              idx === currentIndex ? 'w-6 bg-slate-800 dark:bg-slate-200' : 'bg-slate-300 dark:bg-slate-600'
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
            className="absolute inset-0 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] backface-hidden overflow-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="relative w-full h-full">
              <img 
                src={cardImage} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
              <div className="relative h-full p-6 flex flex-col items-center justify-center text-white">
                <p className="text-xs uppercase tracking-wider mb-4 opacity-90 font-bold">{category}</p>
                <h3 className="text-2xl font-bold text-center drop-shadow-lg">{currentCard?.front}</h3>
                <p className="text-sm mt-4 opacity-80">Tap to flip</p>
              </div>
            </div>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 bg-white dark:bg-slate-800 p-6 flex flex-col items-center justify-center border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <p className="text-slate-600 dark:text-slate-200 text-center leading-relaxed">{currentCard?.back}</p>
          </div>
        </motion.div>
      </div>

      {/* AI Study Tip */}
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-md mt-4 p-4 bg-purple-50 border-4 border-purple-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-[#5B21B6] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B21B6] mb-1">
                  Memory Tip
                </p>
                {loadingTip ? (
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-4 h-4 border-2 border-[#5B21B6] border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Generating tip...</span>
                  </div>
                ) : (
                  <p className="text-sm text-slate-700 leading-relaxed">{aiTip}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mastery Level Indicator */}
      <div className="w-full max-w-md mt-4 p-3 bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Current Status:</span>
        <div className={`px-3 py-1 border-2 border-black text-xs font-bold ${
          currentMasteryLevel === 'known' ? 'bg-green-400' :
          currentMasteryLevel === 'learning' ? 'bg-amber-400' :
          'bg-red-400'
        }`}>
          {currentMasteryLevel === 'known' ? '✓ Known' :
           currentMasteryLevel === 'learning' ? '◐ Learning' :
           '✗ Needs Review'}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-3 mt-6">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrev}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button 
            className="bg-red-400 hover:bg-red-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
            onClick={() => handleMasteryLevel('needs_review')}
            disabled={isAwarding}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Needs Review
          </Button>
          
          <Button 
            className="bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
            onClick={() => handleMasteryLevel('learning')}
            disabled={isAwarding}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Learning
          </Button>
          
          <Button 
            className="bg-green-400 hover:bg-green-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold"
            onClick={() => handleMasteryLevel('known')}
            disabled={isAwarding}
          >
            <Check className="w-4 h-4 mr-2" />
            Known
          </Button>
          
          <Button variant="outline" size="icon" onClick={handleNext}>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-slate-500 text-center">
          Cards prioritized: Needs Review → Learning → Known
        </p>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <Button variant="ghost" onClick={handleShuffle}>
          <Shuffle className="w-4 h-4 mr-2" />
          Shuffle Deck
        </Button>
        
        <Button 
          variant="ghost" 
          onClick={handleGetTip}
          disabled={loadingTip}
          className="text-[#5B21B6]"
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          Get Study Tip
        </Button>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
        Card {currentIndex + 1} of {shuffledCards.length}
      </p>
    </div>
  );
}