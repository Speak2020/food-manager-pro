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
    teal: "bg-teal-100 text-teal-600",
    purple: "bg-purple-100 text-purple-600",
    amber: "bg-amber-100 text-amber-600",
    blue: "bg-blue-100 text-blue-600"
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
        >
          <div className={`w-10 h-10 rounded-xl ${colorMap[item.color]} flex items-center justify-center mb-3`}>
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