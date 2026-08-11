import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Shield, Hand, Truck, Flame, SprayCan, ClipboardCheck, ShieldAlert, FileCheck, Users, GraduationCap, ChevronRight, CheckCircle, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const iconMap = {
  Shield,
  Hand,
  Truck,
  Flame,
  SprayCan,
  ClipboardCheck,
  ShieldAlert,
  FileCheck,
  Users,
  GraduationCap
};

const colorStyles = {
  teal: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-700 text-white border-2 border-black"
  },
  blue: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-700 text-white border-2 border-black"
  },
  green: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-700 text-white border-2 border-black"
  },
  orange: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-700 text-white border-2 border-black"
  },
  purple: {
    bg: "bg-white",
    border: "border-black border-4",
    icon: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-700 text-white border-2 border-black"
  }
};

const weekImages = {
  1: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
  2: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80",
  3: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80",
  4: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80",
  5: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/3f2220af3_IMG_2448.jpeg",
  6: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
  7: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80",
  8: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
  9: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80",
  10: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80"
};

export default function WeekCard({ week, progress, isUnlocked = true, index }) {
  const Icon = iconMap[week.icon] || Shield;
  const styles = colorStyles[week.color] || colorStyles.teal;
  const isComplete = progress >= 100;
  const weekImage = weekImages[week.week];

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
        <div className={`transition-all duration-300 ${styles.bg} ${styles.border} ${isUnlocked ? 'hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]' : 'opacity-60'} overflow-hidden`}>
          <div className="flex flex-col sm:flex-row items-stretch">
            {/* Image Section */}
            <div className="relative w-full sm:w-40 h-32 sm:h-auto flex-shrink-0">
              <img 
                src={weekImage}
                alt={`Week ${week.week}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
              {!isUnlocked && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-white" />
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-5 flex-1">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${styles.icon} flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex-shrink-0`}>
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
                      <Badge className="bg-green-500 text-white border-2 border-black">Complete</Badge>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-slate-800 text-base sm:text-lg mb-1 break-words">
                    {week.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 line-clamp-2 break-words">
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
          </div>
        </div>
      </Link>
    </motion.div>
  );
}