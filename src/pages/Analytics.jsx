import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, TrendingUp, Clock, Target, AlertCircle, Award, BarChart3 } from 'lucide-react';
import { curriculumData } from '@/components/curriculum/curriculumData';

import TimeAnalytics from '@/components/analytics/TimeAnalytics';
import PerformanceAnalytics from '@/components/analytics/PerformanceAnalytics';
import WeakAreasAnalytics from '@/components/analytics/WeakAreasAnalytics';
import ComparisonAnalytics from '@/components/analytics/ComparisonAnalytics';

export default function Analytics() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        window.location.href = createPageUrl('Pricing');
      }
    };
    fetchUser();
  }, []);

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: studySessions = [] } = useQuery({
    queryKey: ['studySessions'],
    queryFn: () => base44.entities.StudySession.list()
  });

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      {/* Header */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" size="sm" className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] min-h-11 min-w-11">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-bold text-lg text-slate-800">Learning Analytics</h1>
              <p className="text-xs text-slate-500">Deep insights into your progress</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-slate-600" />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-bold text-slate-600 uppercase">Total Study Time</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {Math.round(studySessions.reduce((sum, s) => sum + s.duration_minutes, 0) / 60)}h
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {studySessions.reduce((sum, s) => sum + s.duration_minutes, 0)} minutes
            </p>
          </div>

          <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-green-600" />
              <h3 className="text-xs font-bold text-slate-600 uppercase">Avg Quiz Score</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {quizScores.length > 0 ? Math.round(quizScores.reduce((sum, q) => sum + q.score, 0) / quizScores.length) : 0}%
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {quizScores.length} quizzes taken
            </p>
          </div>

          <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-amber-600" />
              <h3 className="text-xs font-bold text-slate-600 uppercase">Practice Exams</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {practiceExams.filter(e => e.passed).length}/{practiceExams.length}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {practiceExams.length > 0 ? Math.round((practiceExams.filter(e => e.passed).length / practiceExams.length) * 100) : 0}% pass rate
            </p>
          </div>

          <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <h3 className="text-xs font-bold text-slate-600 uppercase">Improvement</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {(() => {
                if (quizScores.length < 2) return 'N/A';
                const sortedScores = [...quizScores].sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
                const firstScore = sortedScores[0].score;
                const lastScore = sortedScores[sortedScores.length - 1].score;
                const improvement = lastScore - firstScore;
                return improvement > 0 ? `+${Math.round(improvement)}%` : `${Math.round(improvement)}%`;
              })()}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {quizScores.length < 2 ? 'Take more quizzes' : 'First to latest'}
            </p>
          </div>
        </motion.div>

        {/* Tabs for Different Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs defaultValue="time" className="w-full">
            <TabsList className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 p-1">
              <TabsTrigger value="time" className="data-[state=active]:bg-blue-400">
                <Clock className="w-4 h-4 mr-2" />
                Time Analysis
              </TabsTrigger>
              <TabsTrigger value="performance" className="data-[state=active]:bg-green-400">
                <Target className="w-4 h-4 mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="weak" className="data-[state=active]:bg-amber-400">
                <AlertCircle className="w-4 h-4 mr-2" />
                Weak Areas
              </TabsTrigger>
              <TabsTrigger value="comparison" className="data-[state=active]:bg-purple-400">
                <TrendingUp className="w-4 h-4 mr-2" />
                Comparison
              </TabsTrigger>
            </TabsList>

            <TabsContent value="time">
              <TimeAnalytics 
                studySessions={studySessions}
                studyProgress={studyProgress}
                curriculumData={curriculumData}
              />
            </TabsContent>

            <TabsContent value="performance">
              <PerformanceAnalytics 
                quizScores={quizScores}
                practiceExams={practiceExams}
                flashcardProgress={flashcardProgress}
              />
            </TabsContent>

            <TabsContent value="weak">
              <WeakAreasAnalytics 
                quizScores={quizScores}
                practiceExams={practiceExams}
                studyProgress={studyProgress}
                curriculumData={curriculumData}
              />
            </TabsContent>

            <TabsContent value="comparison">
              <ComparisonAnalytics 
                quizScores={quizScores}
                practiceExams={practiceExams}
                studyProgress={studyProgress}
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}