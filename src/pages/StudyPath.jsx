import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Target, TrendingUp, BookOpen, Brain, 
  AlertCircle, CheckCircle, Zap, ArrowRight, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';

export default function StudyPath() {
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [studyPlan, setStudyPlan] = useState(null);

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const { data: flashcardProgress = [] } = useQuery({
    queryKey: ['flashcardProgress'],
    queryFn: () => base44.entities.FlashcardProgress.list()
  });

  const analyzePerformance = () => {
    // Analyze quiz performance by week
    const weekPerformance = {};
    quizScores.forEach(quiz => {
      if (!weekPerformance[quiz.week_number]) {
        weekPerformance[quiz.week_number] = { scores: [], avgScore: 0 };
      }
      weekPerformance[quiz.week_number].scores.push(quiz.score);
    });

    Object.keys(weekPerformance).forEach(week => {
      const scores = weekPerformance[week].scores;
      weekPerformance[week].avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      weekPerformance[week].status = weekPerformance[week].avgScore >= 75 ? 'strong' : 'weak';
    });

    // Analyze exam performance by domain
    const domainPerformance = {};
    practiceExams.forEach(exam => {
      if (exam.domain) {
        if (!domainPerformance[exam.domain]) {
          domainPerformance[exam.domain] = { scores: [], avgScore: 0 };
        }
        domainPerformance[exam.domain].scores.push(exam.score);
      }
    });

    Object.keys(domainPerformance).forEach(domain => {
      const scores = domainPerformance[domain].scores;
      domainPerformance[domain].avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      domainPerformance[domain].status = domainPerformance[domain].avgScore >= 75 ? 'strong' : 'weak';
    });

    // Identify weak flashcard categories
    const categoryMastery = {};
    Object.keys(flashcards).forEach(category => {
      const categoryCards = flashcards[category];
      const masteredCount = flashcardProgress.filter(
        p => categoryCards.some(c => c.id === p.card_id) && p.mastered
      ).length;
      categoryMastery[category] = {
        total: categoryCards.length,
        mastered: masteredCount,
        percentage: (masteredCount / categoryCards.length) * 100
      };
    });

    // Identify incomplete lessons
    const incompleteLessons = [];
    curriculumData.forEach(week => {
      week.topics.forEach(topic => {
        const completed = studyProgress.find(
          p => p.lesson_id === topic.id && p.completed
        );
        if (!completed) {
          incompleteLessons.push({
            weekNumber: week.week,
            weekTitle: week.title,
            lessonId: topic.id,
            lessonTitle: topic.title
          });
        }
      });
    });

    // Generate recommendations
    const recommendations = {
      priority: [],
      suggested: [],
      review: []
    };

    // Priority: Weak weeks with incomplete lessons
    Object.entries(weekPerformance)
      .filter(([_, data]) => data.status === 'weak')
      .forEach(([week, data]) => {
        const weekNum = parseInt(week);
        const weekData = curriculumData.find(w => w.week === weekNum);
        const weekLessons = incompleteLessons.filter(l => l.weekNumber === weekNum);
        
        if (weekLessons.length > 0) {
          recommendations.priority.push({
            type: 'lessons',
            title: `Revisit Week ${weekNum}: ${weekData?.title}`,
            reason: `Average score: ${Math.round(data.avgScore)}% - Below passing threshold`,
            actions: weekLessons.map(l => ({
              label: l.lessonTitle,
              link: createPageUrl(`WeekDetail?week=${weekNum}`)
            }))
          });
        }
      });

    // Suggested: Weak flashcard categories
    Object.entries(categoryMastery)
      .filter(([_, data]) => data.percentage < 50)
      .forEach(([category, data]) => {
        recommendations.suggested.push({
          type: 'flashcards',
          title: `Practice ${category.charAt(0).toUpperCase() + category.slice(1)} Flashcards`,
          reason: `Only ${data.mastered}/${data.total} mastered (${Math.round(data.percentage)}%)`,
          actions: [{
            label: 'Study Flashcards',
            link: createPageUrl('Flashcards')
          }]
        });
      });

    // Review: Strong areas that need maintenance
    Object.entries(weekPerformance)
      .filter(([_, data]) => data.status === 'strong')
      .slice(0, 2)
      .forEach(([week, data]) => {
        const weekNum = parseInt(week);
        const weekData = curriculumData.find(w => w.week === weekNum);
        
        recommendations.review.push({
          type: 'review',
          title: `Maintain Week ${weekNum} Knowledge`,
          reason: `Current score: ${Math.round(data.avgScore)}% - Keep it fresh`,
          actions: [{
            label: 'Review Materials',
            link: createPageUrl(`WeekDetail?week=${weekNum}`)
          }]
        });
      });

    // Add practice exams if user has weak areas
    if (recommendations.priority.length > 0 || recommendations.suggested.length > 0) {
      recommendations.suggested.push({
        type: 'practice',
        title: 'Take Targeted Practice Exams',
        reason: 'Test your knowledge in weak areas',
        actions: [{
          label: 'Practice Exams',
          link: createPageUrl('PracticeExams')
        }]
      });
    }

    // Calculate overall readiness score
    const allScores = [...quizScores.map(q => q.score), ...practiceExams.map(e => e.score)];
    const readinessScore = allScores.length > 0 
      ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
      : 0;

    setStudyPlan({
      weekPerformance,
      domainPerformance,
      categoryMastery,
      recommendations,
      readinessScore,
      totalTests: allScores.length
    });

    setAnalysisComplete(true);
  };

  useEffect(() => {
    if (quizScores.length > 0 || practiceExams.length > 0 || studyProgress.length > 0) {
      analyzePerformance();
    }
  }, [quizScores, practiceExams, studyProgress, flashcardProgress]);

  const getReadinessStatus = (score) => {
    if (score >= 85) return { label: 'Exam Ready', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 75) return { label: 'Almost There', color: 'text-amber-600', bg: 'bg-amber-100' };
    return { label: 'Keep Studying', color: 'text-red-600', bg: 'bg-red-100' };
  };

  if (!analysisComplete || !studyPlan) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Analyzing your performance...</p>
        </div>
      </div>
    );
  }

  const readinessStatus = getReadinessStatus(studyPlan.readinessScore);

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Your Personalized Study Path</h1>
              <p className="text-sm text-slate-500">AI-powered recommendations based on your performance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Readiness Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Exam Readiness Score</h2>
              <p className="text-slate-600">Based on {studyPlan.totalTests} completed assessments</p>
            </div>
            <div className="text-center">
              <div className={`text-6xl font-bold ${readinessStatus.color} mb-2`}>
                {studyPlan.readinessScore}%
              </div>
              <div className={`px-4 py-2 ${readinessStatus.bg} border-2 border-black font-bold`}>
                {readinessStatus.label}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Priority Actions */}
        {studyPlan.recommendations.priority.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <h2 className="text-2xl font-bold text-slate-800">Priority Actions</h2>
            </div>
            <div className="space-y-4">
              {studyPlan.recommendations.priority.map((rec, idx) => (
                <div key={idx} className="bg-white border-4 border-red-500 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{rec.title}</h3>
                      <p className="text-slate-600">{rec.reason}</p>
                    </div>
                    <div className="w-10 h-10 bg-red-500 border-2 border-black flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rec.actions.map((action, i) => (
                      <Link key={i} to={action.link}>
                        <Button className="bg-red-500 hover:bg-red-600 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                          {action.label}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Suggested Activities */}
        {studyPlan.recommendations.suggested.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-[#5B21B6]" />
              <h2 className="text-2xl font-bold text-slate-800">Suggested Activities</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyPlan.recommendations.suggested.map((rec, idx) => (
                <div key={idx} className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#5B21B6] border-2 border-black flex items-center justify-center flex-shrink-0">
                      {rec.type === 'flashcards' ? (
                        <Brain className="w-5 h-5 text-white" />
                      ) : rec.type === 'practice' ? (
                        <Target className="w-5 h-5 text-white" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{rec.title}</h3>
                      <p className="text-sm text-slate-600">{rec.reason}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rec.actions.map((action, i) => (
                      <Link key={i} to={action.link}>
                        <Button variant="outline" size="sm" className="border-2 border-black font-bold">
                          {action.label}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Review & Maintain */}
        {studyPlan.recommendations.review.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">Review & Maintain</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyPlan.recommendations.review.map((rec, idx) => (
                <div key={idx} className="bg-white border-4 border-green-500 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-start gap-3 mb-4">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">{rec.title}</h3>
                      <p className="text-sm text-slate-600">{rec.reason}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rec.actions.map((action, i) => (
                      <Link key={i} to={action.link}>
                        <Button variant="outline" size="sm" className="border-2 border-black font-bold">
                          {action.label}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* No Data State */}
        {studyPlan.totalTests === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-[#5B21B6]" />
            <h2 className="text-2xl font-bold mb-4">Start Your Learning Journey</h2>
            <p className="text-slate-600 mb-6">
              Complete some lessons and quizzes to get personalized study recommendations
            </p>
            <Link to={createPageUrl('Home')}>
              <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                Go to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        )}
      </main>
    </div>
  );
}