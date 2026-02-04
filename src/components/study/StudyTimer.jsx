import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function StudyTimer({ dailyGoal = 15, todayMinutes = 0 }) {
  const [timeLeft, setTimeLeft] = useState(dailyGoal * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const queryClient = useQueryClient();

  const saveSessionMutation = useMutation({
    mutationFn: async (minutes) => {
      const today = new Date().toISOString().split('T')[0];
      await base44.entities.StudySession.create({
        duration_minutes: minutes,
        session_date: today,
        completed: true
      });
      
      // Award points for study session
      await base44.entities.UserPoints.create({
        action_type: 'lesson_complete',
        points_earned: Math.round(minutes * 2),
        related_id: `study_${Date.now()}`
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['studySessions']);
      queryClient.invalidateQueries(['userPoints']);
    }
  });

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && sessionStartTime) {
      handleComplete();
    }
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    if (!isRunning) {
      setSessionStartTime(Date.now());
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(dailyGoal * 60);
    setSessionStartTime(null);
  };

  const handleComplete = async () => {
    setIsRunning(false);
    const minutesStudied = Math.round((dailyGoal * 60 - timeLeft) / 60);
    if (minutesStudied > 0) {
      await saveSessionMutation.mutateAsync(minutesStudied);
    }
    setSessionStartTime(null);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((dailyGoal * 60 - timeLeft) / (dailyGoal * 60)) * 100;
  const totalToday = todayMinutes + Math.round((dailyGoal * 60 - timeLeft) / 60);
  const goalMet = totalToday >= dailyGoal;

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-slate-700" />
        <h3 className="font-bold text-lg text-slate-800">Study Timer</h3>
      </div>

      <div className="text-center mb-4">
        <div className="text-5xl font-bold text-slate-800 mb-2">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
          <span>Today: {totalToday}/{dailyGoal} min</span>
          {goalMet && <CheckCircle className="w-4 h-4 text-green-600" />}
        </div>
      </div>

      <div className="mb-4">
        <div className="h-2 bg-slate-200 border-2 border-black overflow-hidden">
          <motion.div
            className="h-full bg-sky-400"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="flex gap-2">
        {!isRunning ? (
          <Button
            onClick={handleStart}
            className="flex-1 bg-[#2E0854] text-white hover:bg-[#4C1D95] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Play className="w-4 h-4 mr-2" />
            {timeLeft === dailyGoal * 60 ? 'Start' : 'Resume'}
          </Button>
        ) : (
          <Button
            onClick={handlePause}
            className="flex-1 bg-amber-400 text-black hover:bg-amber-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
        )}
        
        <Button
          onClick={handleReset}
          variant="outline"
          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        
        {sessionStartTime && (
          <Button
            onClick={handleComplete}
            disabled={saveSessionMutation.isPending}
            className="bg-green-500 text-white hover:bg-green-600 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <CheckCircle className="w-4 h-4" />
          </Button>
        )}
      </div>

      {goalMet && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 bg-green-100 border-2 border-green-600 p-3 text-center"
        >
          <p className="text-sm font-bold text-green-800">🎉 Daily goal achieved!</p>
        </motion.div>
      )}
    </div>
  );
}