import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp } from 'lucide-react';

export default function PointsDisplay({ points, recentPoints = 0 }) {
  return (
    <div className="flex items-center gap-2 group relative">
      <div className="flex items-center gap-2 bg-amber-400 border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all">
        <Zap className="w-4 h-4 text-black" />
        <span className="font-bold text-black">{points}</span>
      </div>
      
      {recentPoints > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-1 text-green-600 font-bold text-sm"
        >
          <TrendingUp className="w-3 h-3" />
          +{recentPoints}
        </motion.div>
      )}
      
      {points === 0 && (
        <div className="absolute hidden group-hover:block top-full right-0 mt-2 bg-slate-800 text-white px-3 py-2 text-xs w-48 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-50">
          <p className="font-bold mb-1">Start earning points!</p>
          <p className="text-slate-300">+10 pts per lesson<br />+5 pts per flashcard<br />+20 pts per quiz passed</p>
        </div>
      )}
    </div>
  );
}