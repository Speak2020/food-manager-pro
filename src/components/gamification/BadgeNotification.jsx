import React from 'react';
import { motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BadgeNotification({ badge, onClose }) {
  React.useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 50 }}
      className="fixed bottom-8 right-8 z-[200] max-w-sm"
    >
      <div className="bg-amber-400 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 w-6 h-6 bg-white border-2 border-black flex items-center justify-center hover:bg-gray-100"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-8 h-8 text-amber-600" />
          </div>
          
          <div>
            <p className="text-sm font-bold text-black mb-1">🎉 Badge Earned!</p>
            <h3 className="text-lg font-bold text-black mb-1">{badge.name}</h3>
            <p className="text-sm text-black">{badge.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}