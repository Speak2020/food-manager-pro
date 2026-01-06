import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Shield, Hand, Truck, Flame, SprayCan, ChevronRight, CheckCircle, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const iconMap = {
  Shield,
  Hand,
  Truck,
  Flame,
  SprayCan
};

const colorStyles = {
  teal: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-[#5B21B6]",
    text: "text-[#5B21B6]",
    badge: "bg-[#5B21B6] text-white border-2 border-black"
  },
  blue: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-sky-400",
    text: "text-sky-600",
    badge: "bg-sky-400 text-black border-2 border-black"
  },
  green: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-[#5B21B6]",
    text: "text-[#5B21B6]",
    badge: "bg-[#5B21B6] text-white border-2 border-black"
  },
  orange: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-sky-400",
    text: "text-sky-600",
    badge: "bg-sky-400 text-black border-2 border-black"
  },
  purple: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-[#5B21B6]",
    text: "text-[#5B21B6]",
    badge: "bg-[#5B21B6] text-white border-2 border-black"
  }
};

export default function WeekCard({ week, progress, isUnlocked = true, index }) {
  const Icon = iconMap[week.icon] || Shield;
  const styles = colorStyles[week.color] || colorStyles.teal;
  const isComplete = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        to={isUnlocked ? createPageUrl(`WeekDetail?week=${week.week}`) : "#"}
        className={`block ${!isUnlocked && 'cursor-not-allowed'}`}
      >
        <div className={`p-5 transition-all duration-300 ${styles.bg} ${styles.border} ${isUnlocked ? 'hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'opacity-60'}`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 ${styles.icon} flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
              {isComplete ? (
                <CheckCircle className="w-6 h-6 text-white" />
              ) : !isUnlocked ? (
                <Lock className="w-5 h-5 text-white" />
              ) : (
                <Icon className="w-6 h-6 text-white" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className={styles.badge}>
                  Week {week.week}
                </Badge>
                {isComplete && (
                  <Badge className="bg-green-500 text-white">Complete</Badge>
                )}
              </div>
              
              <h3 className="font-semibold text-slate-800 text-lg mb-1 truncate">
                {week.title}
              </h3>
              
              <p className="text-sm text-slate-500 line-clamp-2">
                {week.goal}
              </p>
              
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-500">Progress</span>
                  <span className={`text-xs font-medium ${styles.text}`}>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-gray-200 border border-black overflow-hidden">
                  <motion.div
                    className={`h-full ${styles.icon} border-r border-black`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  />
                </div>
              </div>
            </div>
            
            {isUnlocked && (
              <ChevronRight className={`w-5 h-5 ${styles.text} flex-shrink-0`} />
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}