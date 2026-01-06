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
    bg: "bg-teal-50",
    border: "border-teal-200",
    icon: "bg-teal-500",
    text: "text-teal-700",
    badge: "bg-teal-100 text-teal-700"
  },
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    icon: "bg-blue-500",
    text: "text-blue-700",
    badge: "bg-blue-100 text-blue-700"
  },
  green: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: "bg-emerald-500",
    text: "text-emerald-700",
    badge: "bg-emerald-100 text-emerald-700"
  },
  orange: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: "bg-amber-500",
    text: "text-amber-700",
    badge: "bg-amber-100 text-amber-700"
  },
  purple: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    icon: "bg-purple-500",
    text: "text-purple-700",
    badge: "bg-purple-100 text-purple-700"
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
        <div className={`p-5 rounded-2xl border-2 transition-all duration-300 ${styles.bg} ${styles.border} ${isUnlocked ? 'hover:shadow-lg hover:scale-[1.02]' : 'opacity-60'}`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${styles.icon} flex items-center justify-center shadow-lg`}>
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
                <div className="h-2 bg-white rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${styles.icon}`}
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