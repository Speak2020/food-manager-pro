import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp } from 'lucide-react';

export default function PointsDisplay({ points, recentPoints = 0 }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 bg-amber-400 border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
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
    </div>
  );
}