import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Brain, Lightbulb } from 'lucide-react';

export default function QuickActionsGrid({ totalCards }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-4 sm:mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      
      <Link to={createPageUrl('Flashcards')}>
        <div className="relative bg-white border-2 sm:border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
          <div className="relative h-32 sm:h-40 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
              alt="Study flashcards"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
              <div className="flex items-center gap-2 text-white">
                <Brain className="w-5 h-5 sm:w-6 sm:h-6" />
                <h3 className="text-base sm:text-lg font-bold">Practice Flashcards</h3>
              </div>
            </div>
          </div>
          <div className="p-3 sm:p-4 bg-[#2E0854] text-white">
            <p className="text-xs sm:text-sm text-purple-100">
              {totalCards} cards across 4 categories
            </p>
          </div>
        </div>
      </Link>

      <Link to={createPageUrl('Resources')}>
        <div className="relative bg-white border-2 sm:border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
          <div className="relative h-32 sm:h-40 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80"
              alt="Note taking and studying"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
              <div className="flex items-center gap-2 text-white">
                <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
                <h3 className="text-base sm:text-lg font-bold">Study Resources</h3>
              </div>
            </div>
          </div>
          <div className="p-3 sm:p-4 bg-sky-400 text-black">
            <p className="text-xs sm:text-sm text-black/80">
              Infographics, checklists, and quick references
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}