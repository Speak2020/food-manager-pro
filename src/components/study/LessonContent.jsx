import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, BookOpen, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';

export default function LessonContent({ topic, isCompleted, onComplete }) {
  const [showContent, setShowContent] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
    >
      <div 
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={() => setShowContent(!showContent)}
      >
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-green-100' : 'bg-slate-100'}`}>
            {isCompleted ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <BookOpen className="w-5 h-5 text-slate-500" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{topic.title}</h3>
            <p className="text-sm text-slate-500">{topic.description}</p>
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${showContent ? 'rotate-90' : ''}`} />
      </div>

      {showContent && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-slate-100"
        >
          <div className="p-5">
            <div className="prose prose-slate prose-sm max-w-none">
              <ReactMarkdown>{topic.content}</ReactMarkdown>
            </div>

            {!isCompleted && (
              <div className="mt-6 pt-4 border-t border-slate-100">
                <Button 
                  onClick={() => onComplete(topic.id)}
                  className="w-full bg-teal-600 hover:bg-teal-700"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Mark as Complete
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}