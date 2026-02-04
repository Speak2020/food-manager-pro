import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Brain, Trophy, Clock } from 'lucide-react';

export default function QuickStats({ stats }) {
  const items = [
    {
      icon: BookOpen,
      label: "Lessons Completed",
      value: stats.lessonsCompleted,
      total: stats.totalLessons,
      color: "teal"
    },
    {
      icon: Brain,
      label: "Cards Mastered",
      value: stats.cardsMastered,
      total: stats.totalCards,
      color: "purple"
    },
    {
      icon: Trophy,
      label: "Best Quiz Score",
      value: stats.bestScore ? `${stats.bestScore}%` : "—",
      color: "amber"
    },
    {
      icon: Clock,
      label: "Current Week",
      value: `Week ${stats.currentWeek}`,
      color: "blue"
    }
  ];

  const colorMap = {
    teal: "bg-slate-700 text-white",
    purple: "bg-slate-700 text-white",
    amber: "bg-slate-700 text-white",
    blue: "bg-slate-700 text-white"
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white border-4 border-black p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className={`w-10 h-10 ${colorMap[item.color]} border-2 border-black flex items-center justify-center mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
            <item.icon className="w-5 h-5" />
          </div>
          <div className="text-2xl font-bold text-slate-800">
            {item.value}
            {item.total && (
              <span className="text-sm font-normal text-slate-400">/{item.total}</span>
            )}
          </div>
          <div className="text-sm text-slate-500">{item.label}</div>
        </motion.div>
      ))}
    </div>
  );
}