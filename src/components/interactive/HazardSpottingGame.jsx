import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Zap, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

const HAZARD_SCENARIOS = [
  {
    id: 'raw_above_ready',
    title: 'Raw Meat Above Ready-to-Eat',
    image: 'https://images.unsplash.com/photo-1556910103-2b02b40a8c37?w=600&q=80',
    hazards: [
      { id: 'meat', x: 60, y: 30, w: 25, h: 20, violation: 'Raw poultry stored above lettuce' }
    ],
    description: 'Cross-contamination risk: Raw meat is dripping onto ready-to-eat food'
  },
  {
    id: 'no_handwash',
    title: 'Skip Hand Washing',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    hazards: [
      { id: 'hands', x: 45, y: 40, w: 20, h: 30, violation: 'Chef handling food without washing hands after touching face' }
    ],
    description: 'Personal hygiene violation: Direct contact contamination'
  },
  {
    id: 'temp_abuse',
    title: 'Temperature Danger Zone',
    image: 'https://images.unsplash.com/photo-1556742409-a57eea69581c?w=600&q=80',
    hazards: [
      { id: 'food', x: 35, y: 50, w: 35, h: 25, violation: 'Hot food left at room temperature for 3+ hours' }
    ],
    description: 'Time/temperature abuse: Bacteria multiplication risk'
  }
];

export default function HazardSpottingGame({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [gameActive, setGameActive] = useState(true);
  const [foundHazards, setFoundHazards] = useState(new Set());
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  const scenario = HAZARD_SCENARIOS[currentIndex];
  const allHazardsFound = foundHazards.size === scenario.hazards.length;

  // Timer logic
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return;

    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, gameActive]);

  // End game when time runs out
  useEffect(() => {
    if (timeLeft === 0 && gameActive) {
      endRound(false);
    }
  }, [timeLeft, gameActive]);

  const handleHazardTap = async (hazardId) => {
    if (!gameActive || foundHazards.has(hazardId)) return;

    const hazard = scenario.hazards.find(h => h.id === hazardId);
    const newFound = new Set(foundHazards);
    newFound.add(hazardId);
    setFoundHazards(newFound);

    // Award points for correct identification
    const pointsEarned = Math.max(Math.floor(timeLeft * 10), 10);
    setScore(prev => prev + pointsEarned);

    setFeedback(`✓ Correct! ${hazard.violation} (+${pointsEarned} pts)`);

    // Save to database
    try {
      await base44.entities.UserPoints.create({
        action_type: 'lesson_complete',
        points_earned: pointsEarned,
        related_id: `hazard_${hazardId}_${Date.now()}`
      });
    } catch (error) {
      console.error('Error saving points:', error);
    }

    // If all hazards found, advance
    if (newFound.size === scenario.hazards.length) {
      setTimeout(() => nextRound(true), 1000);
    }
  };

  const endRound = (success) => {
    setGameActive(false);
    if (!success && foundHazards.size === 0) {
      setFeedback('⏰ Time\'s up! You missed this hazard.');
      toast.error('Missed the hazard—but you\'ll spot it next time!');
    }
  };

  const nextRound = (success) => {
    if (currentIndex < HAZARD_SCENARIOS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(5);
      setFoundHazards(new Set());
      setGameActive(true);
      setFeedback('');
    } else {
      completeGame();
    }
  };

  const completeGame = async () => {
    toast.success(`🎉 Game Complete! You scored ${score} points!`);
    
    // Record completion
    try {
      await base44.entities.AnalyticsEvent.create({
        event_type: 'lesson_completed',
        metadata: { game: 'hazard_spotting', final_score: score }
      });
    } catch (error) {
      console.error('Error saving analytics:', error);
    }

    if (onComplete) onComplete(score);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setTimeLeft(5);
    setFoundHazards(new Set());
    setScore(0);
    setGameActive(true);
    setFeedback('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500 border-2 border-black flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-800">Spot the Hazard</h3>
            <p className="text-xs text-slate-500">5-second challenge</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-slate-800">{score}</div>
          <div className="text-xs text-slate-500">points</div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4 flex items-center gap-2">
        {HAZARD_SCENARIOS.map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 border-2 border-black ${
              i < currentIndex ? 'bg-green-500' : i === currentIndex ? 'bg-amber-400' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Timer & Title */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-slate-800">{scenario.title}</h4>
          <div className={`text-3xl font-bold px-3 py-1 border-2 border-black ${
            timeLeft <= 2 ? 'bg-red-500 text-white animate-pulse' : 'bg-sky-400 text-black'
          }`}>
            {timeLeft}s
          </div>
        </div>
        <p className="text-sm text-slate-600">{scenario.description}</p>
      </div>

      {/* Image with Hazard Zones */}
      <div className="relative mb-6 border-4 border-black bg-slate-100">
        <img
          src={scenario.image}
          alt={scenario.title}
          className="w-full h-64 object-cover"
        />

        {/* Hazard Tap Zones */}
        {scenario.hazards.map(hazard => (
          <motion.button
            key={hazard.id}
            onClick={() => handleHazardTap(hazard.id)}
            disabled={!gameActive || foundHazards.has(hazard.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`absolute border-4 transition-all ${
              foundHazards.has(hazard.id)
                ? 'border-green-500 bg-green-500/20 cursor-default'
                : gameActive
                ? 'border-red-500 hover:border-red-700 hover:bg-red-500/30 cursor-pointer'
                : 'border-red-500 bg-red-500/20 cursor-default'
            }`}
            style={{
              left: `${hazard.x}%`,
              top: `${hazard.y}%`,
              width: `${hazard.w}%`,
              height: `${hazard.h}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {foundHazards.has(hazard.id) && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-2xl font-bold drop-shadow-lg">✓</div>
              </div>
            )}
          </motion.button>
        ))}

        {/* Pulsing Indicator for Unfound Hazards */}
        {gameActive && foundHazards.size === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-white text-center drop-shadow-lg"
            >
              <AlertTriangle className="w-12 h-12 mx-auto mb-2" />
              <p className="font-bold text-sm">Find the hazard!</p>
            </motion.div>
          </div>
        )}
      </div>

      {/* Feedback */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-amber-100 border-2 border-black text-sm font-bold text-slate-800"
        >
          {feedback}
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-3 justify-between">
        <Button
          onClick={resetGame}
          variant="outline"
          className="border-2 border-black bg-white hover:bg-gray-100"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Restart
        </Button>

        {!gameActive && (
          <>
            {allHazardsFound ? (
              <Button
                onClick={() => nextRound(true)}
                className="bg-green-500 hover:bg-green-600 text-white border-2 border-black font-bold flex-1"
              >
                {currentIndex < HAZARD_SCENARIOS.length - 1 ? 'Next Hazard' : 'Finish Game'}
                <Zap className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => nextRound(false)}
                className="bg-slate-500 hover:bg-slate-600 text-white border-2 border-black font-bold flex-1"
              >
                Skip & Learn
              </Button>
            )}
          </>
        )}
      </div>

      {/* Progress Info */}
      <div className="mt-4 text-xs text-slate-600">
        Scenario {currentIndex + 1} of {HAZARD_SCENARIOS.length}
        {allHazardsFound && <span className="ml-2 font-bold text-green-600">✓ All hazards found!</span>}
      </div>
    </motion.div>
  );
}