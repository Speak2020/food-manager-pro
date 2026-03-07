import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function StudyTimer({ dailyGoal = 15, todayMinutes = 0 }) {
  // Ensure dailyGoal is within valid range (5-30 minutes)
  const validGoal = Math.max(5, Math.min(30, dailyGoal));
  const [sessionDuration, setSessionDuration] = useState(validGoal * 60);
  const [timeLeft, setTimeLeft] = useState(validGoal * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [alarmSounded, setAlarmSounded] = useState(false);
  const queryClient = useQueryClient();

  // Update sessionDuration and timeLeft when dailyGoal changes
  useEffect(() => {
    if (!isRunning && !sessionStartTime) {
      setSessionDuration(validGoal * 60);
      setTimeLeft(validGoal * 60);
      setAlarmSounded(false);
    }
  }, [validGoal, isRunning, sessionStartTime]);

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
        setTimeLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && sessionStartTime && !alarmSounded) {
      // Alarm when time runs out
      try {
        new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj==').play().catch(() => {});
      } catch (e) {}
      alert('⏰ Time is up! Would you like to:\n\n✅ Continue (Add 5 more minutes)\n❌ Stop');
      setAlarmSounded(true);
      setIsRunning(false);
    }
  }, [isRunning, timeLeft, sessionStartTime, alarmSounded]);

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
    setTimeLeft(sessionDuration);
    setSessionStartTime(null);
    setAlarmSounded(false);
  };

  const handleComplete = async () => {
    setIsRunning(false);
    setAlarmSounded(false);
    const minutesStudied = Math.round((sessionDuration - timeLeft) / 60);
    if (minutesStudied > 0) {
      await saveSessionMutation.mutateAsync(minutesStudied);
    }
    setSessionStartTime(null);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (sessionDuration - timeLeft) / sessionDuration * 100;
  const totalToday = todayMinutes + Math.round((sessionDuration - timeLeft) / 60);
  const goalMet = totalToday >= validGoal;
  const progressPercent = Math.min(totalToday / validGoal * 100, 100);

  const adjustTime = (amount) => {
    const newDuration = Math.max(5 * 60, sessionDuration + amount);
    setSessionDuration(newDuration);
    if (!isRunning) {
      setTimeLeft(newDuration);
    }
  };

  return (
    <div className="bg-slate-200 dark:bg-slate-700 p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-700 dark:text-slate-200" />
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Daily Study Goal</h3>
        </div>
        {goalMet &&
        <div className="bg-green-400 border-2 border-black px-2 py-1">
            <span className="text-xs font-bold text-black">✓ COMPLETE</span>
          </div>
        }
      </div>

      <div className="text-center mb-4">
        <div className="text-5xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="flex items-center justify-center gap-2 text-sm">
          <span className={goalMet ? 'text-green-700 dark:text-green-400 font-bold' : 'text-slate-600 dark:text-slate-300'}>
            {totalToday}/{validGoal} min today
          </span>
        </div>

        <div className="flex justify-center gap-2 mt-3">
          <Button
            onClick={() => adjustTime(-300)}
            variant="outline"
            size="sm"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold"
            disabled={isRunning || sessionDuration <= 5 * 60}>

            -5 min
          </Button>
          <Button
            onClick={() => adjustTime(300)}
            variant="outline"
            size="sm"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold"
            disabled={isRunning}>

            +5 min
          </Button>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span>Session Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-slate-300 dark:bg-slate-600 border-2 border-black overflow-hidden mb-3">
          <motion.div
            className="h-full bg-sky-400"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.3 }} />
        </div>
        
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span>Daily Goal Progress</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-3 bg-slate-300 dark:bg-slate-600 border-2 border-black overflow-hidden">
          <motion.div
            className={`h-full ${goalMet ? 'bg-green-500' : 'bg-amber-400'}`}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }} />

        </div>
      </div>

      <div className="flex gap-2">
        {!isRunning ?
        <Button
          onClick={handleStart}
          className="flex-1 bg-[#2E0854] text-white hover:bg-[#4C1D95] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">

            <Play className="w-4 h-4 mr-2" />
            {timeLeft === dailyGoal * 60 ? 'Start' : 'Resume'}
          </Button> :

        <Button
          onClick={handlePause}
          className="flex-1 bg-amber-400 text-black hover:bg-amber-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">

            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
        }
        
        <Button
          onClick={handleReset}
          variant="outline"
          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">

          <RotateCcw className="w-4 h-4" />
        </Button>
        
        {sessionStartTime &&
        <Button
          onClick={handleComplete}
          disabled={saveSessionMutation.isPending}
          className="bg-green-500 text-white hover:bg-green-600 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">

            <CheckCircle className="w-4 h-4" />
          </Button>
        }
      </div>

      {goalMet &&
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mt-4 bg-green-400 border-2 border-black p-3 text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">

          <p className="text-sm font-bold text-black">🎉 Daily goal achieved! Keep up the great work!</p>
        </motion.div>
      }
      
      {!goalMet && totalToday > 0 &&
      <p className="mt-4 text-xs text-center text-slate-500">
          {validGoal - totalToday} min remaining to reach your goal
        </p>
      }
    </div>);

}