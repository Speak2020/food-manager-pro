import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, TrendingUp, Users, DollarSign, Award,
  Clock, Zap, BookOpen, Brain
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminAnalytics() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await base44.auth.me();
      if (userData.role !== 'admin') {
        window.location.href = createPageUrl('Home');
        return;
      }
      setUser(userData);
    };
    fetchUser();
  }, []);

  const { data: users = [] } = useQuery({
    queryKey: ['allUsers'],
    queryFn: async () => {
      const response = await base44.functions.invoke('getAnalytics', { type: 'users' });
      return response.data.users || [];
    },
    enabled: !!user
  });

  const { data: events = [] } = useQuery({
    queryKey: ['analyticsEvents'],
    queryFn: () => base44.asServiceRole.entities.AnalyticsEvent.list(),
    enabled: !!user
  });

  const { data: exams = [] } = useQuery({
    queryKey: ['allExams'],
    queryFn: () => base44.asServiceRole.entities.PracticeExam.list(),
    enabled: !!user
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Calculate metrics
  const trialUsers = users.filter(u => u.data?.subscription_status === 'trial').length;
  const paidUsers = users.filter(u => 
    u.data?.subscription_status === 'active' || 
    u.data?.subscription_status === 'lifetime'
  ).length;
  const conversionRate = trialUsers > 0 ? ((paidUsers / (trialUsers + paidUsers)) * 100).toFixed(1) : 0;

  const trialStarted = events.filter(e => e.event_type === 'trial_started').length;
  const upgradedMonthly = events.filter(e => e.event_type === 'upgraded_monthly').length;
  const upgradedLifetime = events.filter(e => e.event_type === 'upgraded_lifetime').length;
  const totalUpgrades = upgradedMonthly + upgradedLifetime;
  const actualConversionRate = trialStarted > 0 ? ((totalUpgrades / trialStarted) * 100).toFixed(1) : 0;

  // AI Tutor usage
  const aiTutorSessions = events.filter(e => e.event_type === 'ai_tutor_session_ended');
  const avgAITutorDuration = aiTutorSessions.length > 0
    ? Math.floor(aiTutorSessions.reduce((sum, e) => sum + (e.session_duration_seconds || 0), 0) / aiTutorSessions.length / 60)
    : 0;

  // Pass rates by feature usage
  const usersWithAITutor = new Set(
    events.filter(e => e.event_type === 'ai_tutor_session_started').map(e => e.created_by)
  );
  const passedExams = exams.filter(e => e.passed);
  const passedWithAITutor = passedExams.filter(e => usersWithAITutor.has(e.created_by)).length;
  const passedWithoutAITutor = passedExams.length - passedWithAITutor;
  const aiTutorCorrelation = passedExams.length > 0 
    ? ((passedWithAITutor / passedExams.length) * 100).toFixed(1)
    : 0;

  // Drop-off analysis
  const weeklyProgress = {};
  events.filter(e => e.event_type === 'lesson_completed').forEach(e => {
    const week = e.metadata?.week || 1;
    weeklyProgress[week] = (weeklyProgress[week] || 0) + 1;
  });

  const lessonViewed = events.filter(e => e.event_type === 'lesson_viewed');
  const lessonCompleted = events.filter(e => e.event_type === 'lesson_completed');
  const completionRate = lessonViewed.length > 0 
    ? ((lessonCompleted.length / lessonViewed.length) * 100).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to={createPageUrl('AdminDashboard')}>
              <Button variant="outline" size="sm" className="border-2 border-black">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold">Business Analytics</h1>
              <p className="text-sm text-slate-500">Conversion, engagement & performance metrics</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Conversion Metrics */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Conversion Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Trials Started</div>
              <div className="text-3xl font-bold text-slate-800">{trialStarted}</div>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Paid Conversions</div>
              <div className="text-3xl font-bold text-green-600">{totalUpgrades}</div>
              <div className="text-xs text-slate-500 mt-1">
                {upgradedMonthly} monthly, {upgradedLifetime} lifetime
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-emerald-500 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-black/70 mb-2 font-bold">Conversion Rate</div>
              <div className="text-3xl font-bold text-black">{actualConversionRate}%</div>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Current Users</div>
              <div className="text-3xl font-bold text-slate-800">{users.length}</div>
              <div className="text-xs text-slate-500 mt-1">
                {trialUsers} trial, {paidUsers} paid
              </div>
            </div>
          </div>
        </div>

        {/* Feature Correlation */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Feature Usage & Success Correlation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">AI Tutor Sessions</div>
              <div className="text-3xl font-bold text-purple-600">{aiTutorSessions.length}</div>
              <div className="text-xs text-slate-500 mt-1">
                Avg {avgAITutorDuration} min per session
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-white/80 mb-2 font-bold">AI Tutor → Pass Rate</div>
              <div className="text-3xl font-bold text-white">{aiTutorCorrelation}%</div>
              <div className="text-xs text-white/70 mt-1">
                {passedWithAITutor} passed with AI vs {passedWithoutAITutor} without
              </div>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Total Exams Taken</div>
              <div className="text-3xl font-bold text-slate-800">{exams.length}</div>
              <div className="text-xs text-slate-500 mt-1">
                {passedExams.length} passed ({exams.length > 0 ? ((passedExams.length / exams.length) * 100).toFixed(0) : 0}% pass rate)
              </div>
            </div>
          </div>
        </div>

        {/* Drop-off Analysis */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Curriculum Engagement & Drop-off
          </h2>
          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div className="text-center p-4 bg-slate-50 border-2 border-slate-200">
                <div className="text-sm text-slate-600 mb-1">Lessons Viewed</div>
                <div className="text-2xl font-bold text-slate-800">{lessonViewed.length}</div>
              </div>
              <div className="text-center p-4 bg-slate-50 border-2 border-slate-200">
                <div className="text-sm text-slate-600 mb-1">Lessons Completed</div>
                <div className="text-2xl font-bold text-green-600">{lessonCompleted.length}</div>
              </div>
              <div className="text-center p-4 bg-green-100 border-2 border-green-400">
                <div className="text-sm text-green-800 mb-1 font-bold">Completion Rate</div>
                <div className="text-2xl font-bold text-green-700">{completionRate}%</div>
              </div>
              <div className="text-center p-4 bg-slate-50 border-2 border-slate-200">
                <div className="text-sm text-slate-600 mb-1">Week Completions</div>
                <div className="text-2xl font-bold text-slate-800">
                  {events.filter(e => e.event_type === 'week_completed').length}
                </div>
              </div>
              <div className="text-center p-4 bg-amber-100 border-2 border-amber-400">
                <div className="text-sm text-amber-800 mb-1 font-bold">Curriculum Done</div>
                <div className="text-2xl font-bold text-amber-700">
                  {events.filter(e => e.event_type === 'curriculum_completed').length}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-slate-700 mb-3">Lesson Completions by Week</h3>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map(week => (
                  <div key={week} className="text-center p-3 bg-slate-50 border-2 border-slate-200">
                    <div className="text-xs text-slate-600 mb-1">Week {week}</div>
                    <div className="text-xl font-bold text-slate-800">{weeklyProgress[week] || 0}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Crisis Coach Usage */}
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-red-600" />
            Premium Feature Usage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-red-500 to-red-600 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-white/80 mb-2 font-bold">Crisis Coach Used</div>
              <div className="text-3xl font-bold text-white">
                {events.filter(e => e.event_type === 'crisis_coach_used').length}
              </div>
              <div className="text-xs text-white/70 mt-1">Emergency guidance sessions</div>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Flashcard Sessions</div>
              <div className="text-3xl font-bold text-slate-800">
                {events.filter(e => e.event_type === 'flashcard_session_started').length}
              </div>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-sm text-slate-600 mb-2">Practice Exams Started</div>
              <div className="text-3xl font-bold text-slate-800">
                {events.filter(e => e.event_type === 'practice_exam_started').length}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}