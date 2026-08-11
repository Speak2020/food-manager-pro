import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, BookOpen, ClipboardList, Image, 
  ChevronRight, CheckCircle, PlayCircle, Bot
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import LessonContent from '@/components/study/LessonContent';
import QuizComponent from '@/components/study/QuizComponent';
import { curriculumData } from '@/components/curriculum/curriculumData';

// Infographics
import TemperatureDangerZone from '@/components/infographics/TemperatureDangerZone';
import FridgePyramid from '@/components/infographics/FridgePyramid';
import HandwashingSteps from '@/components/infographics/HandwashingSteps';
import SinkSteps from '@/components/infographics/SinkSteps';
import OutbreakCost from '@/components/infographics/OutbreakCost';

const infographicMap = {
  'temperature-danger-zone': TemperatureDangerZone,
  'fridge-pyramid': FridgePyramid,
  'handwashing': HandwashingSteps,
  'sink-steps': SinkSteps,
  'outbreak-cost': OutbreakCost
};

export default function WeekDetail() {
  const queryClient = useQueryClient();
  const urlParams = new URLSearchParams(window.location.search);
  const weekNum = parseInt(urlParams.get('week')) || 1;
  
  const weekData = curriculumData.find(w => w.week === weekNum);
  const [activeTab, setActiveTab] = useState('lessons');

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const createProgressMutation = useMutation({
    mutationFn: async (data) => {
      const { createWithOfflineSupport } = await import('@/components/utils/offlineSync');
      return createWithOfflineSupport('StudyProgress', data);
    },
    onMutate: async (newData) => {
      await queryClient.cancelQueries({ queryKey: ['studyProgress'] });
      const previous = queryClient.getQueryData(['studyProgress']);
      queryClient.setQueryData(['studyProgress'], (old = []) => [
        ...old,
        { ...newData, id: `optimistic-${Date.now()}` }
      ]);
      return { previous };
    },
    onError: (_err, _data, context) => {
      if (context?.previous) queryClient.setQueryData(['studyProgress'], context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['studyProgress'] })
  });

  const createQuizScoreMutation = useMutation({
    mutationFn: async (data) => {
      const { createWithOfflineSupport } = await import('@/components/utils/offlineSync');
      return createWithOfflineSupport('QuizScore', data);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['quizScores'] })
  });

  const isLessonCompleted = (lessonId) => {
    return studyProgress.some(p => p.lesson_id === lessonId && p.completed);
  };

  const handleLessonComplete = async (lessonId) => {
    if (!isLessonCompleted(lessonId)) {
      await createProgressMutation.mutateAsync({
        week_number: weekNum,
        lesson_id: lessonId,
        completed: true,
        completion_date: new Date().toISOString()
      });
    }
  };

  const handleQuizComplete = async (quizData) => {
    await createQuizScoreMutation.mutateAsync({
      week_number: quizData.weekNumber,
      quiz_type: 'weekly',
      score: quizData.score,
      total_questions: quizData.totalQuestions,
      correct_answers: quizData.correctAnswers
    });
  };

  const completedCount = weekData?.topics.filter(t => isLessonCompleted(t.id)).length || 0;
  const totalCount = weekData?.topics.length || 0;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const weekQuizScores = quizScores.filter(s => s.week_number === weekNum);
  const bestQuizScore = weekQuizScores.length > 0 
    ? Math.max(...weekQuizScores.map(s => s.score))
    : null;

  const InfographicComponent = infographicMap[weekData?.infographic?.type];

  if (!weekData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Week not found</p>
      </div>
    );
  }

  const colorStyles = {
    teal: "bg-[#5B21B6]",
    blue: "bg-sky-400",
    green: "bg-[#5B21B6]",
    orange: "bg-sky-400",
    purple: "bg-[#5B21B6]"
  };

  return (
    <div className="min-h-screen bg-sky-100 dark:bg-slate-900">
      {/* Header */}
      <header className={`${colorStyles[weekData.color]} text-${weekData.color === 'blue' || weekData.color === 'orange' ? 'black' : 'white'} border-b-4 border-black relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80" 
            alt="Chef training"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-3 sm:mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="text-xs sm:text-sm font-medium text-white/70 mb-1">Week {weekData.week}</div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 leading-tight">{weekData.title}</h1>
              <p className="text-white/80 text-sm sm:text-base">{weekData.goal}</p>
            </div>
            
            <div className="text-right flex-shrink-0">
              <div className="text-2xl sm:text-3xl font-bold">{Math.round(progress)}%</div>
              <div className="text-xs sm:text-sm text-white/70 whitespace-nowrap">{completedCount}/{totalCount} lessons</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start mb-4 sm:mb-6 bg-white dark:bg-slate-800 p-1 border-2 sm:border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-wrap gap-1">
            <TabsTrigger value="lessons" className="flex items-center gap-1.5 sm:gap-2 data-[state=active]:bg-[#5B21B6] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 dark:text-slate-200 dark:data-[state=inactive]:text-slate-300">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Lessons</span>
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-1.5 sm:gap-2 data-[state=active]:bg-sky-400 data-[state=active]:text-black border-2 border-transparent data-[state=active]:border-black font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 dark:text-slate-200 dark:data-[state=inactive]:text-slate-300">
              <ClipboardList className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Quiz</span>
              {bestQuizScore !== null && (
                <span className="hidden sm:inline ml-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  Best: {bestQuizScore}%
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="infographic" className="flex items-center gap-1.5 sm:gap-2 data-[state=active]:bg-[#5B21B6] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 dark:text-slate-200 dark:data-[state=inactive]:text-slate-300">
              <Image className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Infographic</span>
              <span className="xs:hidden">Visual</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lessons">
            <div className="space-y-4">
              {weekData.topics.map((topic, index) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <LessonContent
                    topic={topic}
                    isCompleted={isLessonCompleted(topic.id)}
                    onComplete={handleLessonComplete}
                  />
                </motion.div>
              ))}
            </div>

            {progress === 100 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-6 bg-green-50 rounded-2xl border border-green-200 text-center"
              >
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-green-800 mb-2">All Lessons Complete!</h3>
                <p className="text-green-600 mb-4">Ready to test your knowledge?</p>
                <Button onClick={() => setActiveTab('quiz')} className="bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Take the Quiz
                </Button>
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="quiz">
            <div className="bg-white dark:bg-slate-800 border-2 sm:border-4 border-black p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <QuizComponent
                questions={weekData.quizQuestions}
                weekNumber={weekNum}
                onComplete={handleQuizComplete}
              />
            </div>
          </TabsContent>

          <TabsContent value="infographic">
            {InfographicComponent ? (
              <InfographicComponent />
            ) : (
              <div className="bg-white rounded-2xl p-8 text-center">
                <Image className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Infographic coming soon</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Navigation */}
        <div className="mt-6 sm:mt-8 flex justify-between gap-2 sm:gap-3">
          {weekNum > 1 && (
            <Link to={createPageUrl(`WeekDetail?week=${weekNum - 1}`)}>
              <Button variant="outline" size="sm" className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs sm:text-sm">
                <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden xs:inline">Week </span>{weekNum - 1}
              </Button>
            </Link>
          )}
          
          <div className="flex-1" />
          
          {weekNum < curriculumData.length && (
            <Link to={createPageUrl(`WeekDetail?week=${weekNum + 1}`)}>
              <Button size="sm" className={`${colorStyles[weekData.color]} ${weekData.color === 'blue' || weekData.color === 'orange' ? 'text-black' : 'text-white'} border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold text-xs sm:text-sm`}>
                <span className="hidden xs:inline">Week </span>{weekNum + 1}
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
              </Button>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}