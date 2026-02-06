import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  Users, TrendingUp, Award, BookOpen, Brain, Trophy,
  ArrowLeft, Search, Filter, Download, BarChart3, PieChart,
  Calendar, Mail, CheckCircle, XCircle, Clock, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { curriculumData } from '@/components/curriculum/curriculumData';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  React.useEffect(() => {
    const checkAdmin = async () => {
      try {
        const userData = await base44.auth.me();
        if (userData.role !== 'admin') {
          navigate(createPageUrl('Home'));
          return;
        }
        setUser(userData);
      } catch (e) {
        navigate(createPageUrl('Pricing'));
      } finally {
        setIsLoading(false);
      }
    };
    checkAdmin();
  }, [navigate]);

  const { data: allUsers = [] } = useQuery({
    queryKey: ['adminUsers'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.User.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allProgress = [] } = useQuery({
    queryKey: ['adminProgress'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.StudyProgress.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allQuizScores = [] } = useQuery({
    queryKey: ['adminQuizScores'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.QuizScore.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allExams = [] } = useQuery({
    queryKey: ['adminExams'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.PracticeExam.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allFlashcards = [] } = useQuery({
    queryKey: ['adminFlashcards'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.FlashcardProgress.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allPoints = [] } = useQuery({
    queryKey: ['adminPoints'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.UserPoints.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  const { data: allBadges = [] } = useQuery({
    queryKey: ['adminBadges'],
    queryFn: async () => {
      const client = base44;
      return await client.asServiceRole.entities.UserBadge.list();
    },
    enabled: !isLoading && user?.role === 'admin'
  });

  // Calculate statistics
  const totalLessons = curriculumData.reduce((acc, week) => acc + week.topics.length, 0);
  const activeUsers = allUsers.filter(u => u.role === 'user' && !u.disabled).length;
  const totalCompletedLessons = allProgress.filter(p => p.completed).length;
  const avgCompletionRate = activeUsers > 0 
    ? ((totalCompletedLessons / (activeUsers * totalLessons)) * 100).toFixed(1)
    : 0;

  const examsTaken = allExams.length;
  const examsPassed = allExams.filter(e => e.passed).length;
  const examPassRate = examsTaken > 0 ? ((examsPassed / examsTaken) * 100).toFixed(1) : 0;

  const avgQuizScore = allQuizScores.length > 0
    ? (allQuizScores.reduce((sum, q) => sum + q.score, 0) / allQuizScores.length).toFixed(1)
    : 0;

  // User engagement by week
  const progressByWeek = {};
  for (let i = 1; i <= 5; i++) {
    const weekData = curriculumData.find(w => w.week === i);
    if (weekData) {
      const weekLessonIds = weekData.topics.map(t => t.id);
      const completed = allProgress.filter(p => 
        weekLessonIds.includes(p.lesson_id) && p.completed
      ).length;
      progressByWeek[i] = completed;
    }
  }

  // User details with progress
  const usersWithProgress = allUsers
    .filter(u => u.role === 'user')
    .map(u => {
      const userProgress = allProgress.filter(p => p.created_by === u.email);
      const userQuizzes = allQuizScores.filter(q => q.created_by === u.email);
      const userExams = allExams.filter(e => e.created_by === u.email);
      const userPoints = allPoints.filter(p => p.created_by === u.email);
      
      const completedLessons = userProgress.filter(p => p.completed).length;
      const progressPercent = totalLessons > 0 ? ((completedLessons / totalLessons) * 100).toFixed(0) : 0;
      const avgScore = userQuizzes.length > 0
        ? (userQuizzes.reduce((sum, q) => sum + q.score, 0) / userQuizzes.length).toFixed(0)
        : 'N/A';
      const examsPassed = userExams.filter(e => e.passed).length;
      const totalPoints = userPoints.reduce((sum, p) => sum + p.points_earned, 0);

      return {
        ...u,
        completedLessons,
        progressPercent,
        avgScore,
        examsPassed,
        examsTotal: userExams.length,
        totalPoints
      };
    })
    .filter(u => 
      !searchQuery || 
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.progressPercent - a.progressPercent);

  if (isLoading) {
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
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">Admin Dashboard</h1>
              <p className="text-xs text-slate-500">Platform Analytics & User Management</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              onClick={() => navigate(createPageUrl('UserManagement'))}
              className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              size="sm"
            >
              <Users className="w-4 h-4 mr-2" />
              Manage Users
            </Button>
            <Button
              onClick={() => navigate(createPageUrl('Home'))}
              variant="outline"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-[#2E0854]" />
              <div className="text-3xl font-bold text-slate-800">{activeUsers}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Active Users</p>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <div className="text-3xl font-bold text-slate-800">{avgCompletionRate}%</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Avg Completion Rate</p>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-8 h-8 text-amber-500" />
              <div className="text-3xl font-bold text-slate-800">{examPassRate}%</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Exam Pass Rate</p>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 text-sky-500" />
              <div className="text-3xl font-bold text-slate-800">{avgQuizScore}%</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Avg Quiz Score</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border-4 border-black p-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white">
              Users
            </TabsTrigger>
            <TabsTrigger value="curriculum" className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white">
              Curriculum
            </TabsTrigger>
            <TabsTrigger value="engagement" className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white">
              Engagement
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Learning Progress by Week */}
              <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Progress by Week
                </h3>
                <div className="space-y-3">
                  {Object.entries(progressByWeek).map(([week, count]) => (
                    <div key={week}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">Week {week}</span>
                        <span className="text-sm font-bold text-slate-800">{count} completions</span>
                      </div>
                      <div className="w-full h-3 bg-slate-200 border-2 border-black">
                        <div
                          className="h-full bg-[#2E0854] transition-all"
                          style={{ width: `${(count / (activeUsers * curriculumData[parseInt(week) - 1]?.topics.length || 1)) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Platform Statistics
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium">Total Lessons Completed</span>
                    </div>
                    <span className="text-lg font-bold text-slate-800">{totalCompletedLessons}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium">Quizzes Taken</span>
                    </div>
                    <span className="text-lg font-bold text-slate-800">{allQuizScores.length}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium">Practice Exams Taken</span>
                    </div>
                    <span className="text-lg font-bold text-slate-800">{examsTaken}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 border-2 border-green-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium">Exams Passed</span>
                    </div>
                    <span className="text-lg font-bold text-green-600">{examsPassed}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-amber-50 border-2 border-amber-200">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-medium">Total Badges Earned</span>
                    </div>
                    <span className="text-lg font-bold text-amber-600">{allBadges.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-2 border-black"
                  />
                </div>
                <Button
                  variant="outline"
                  className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-black">
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">User</th>
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">Progress</th>
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">Avg Score</th>
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">Exams</th>
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">Points</th>
                      <th className="text-left py-3 px-2 text-sm font-bold text-slate-800">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersWithProgress.map((u, index) => (
                      <tr key={u.id} className={index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                        <td className="py-3 px-2">
                          <div>
                            <p className="text-sm font-medium text-slate-800">{u.full_name || 'N/A'}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-slate-200 border border-black">
                              <div
                                className="h-full bg-[#2E0854]"
                                style={{ width: `${u.progressPercent}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold text-slate-700">{u.progressPercent}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-sm font-medium text-slate-700">{u.avgScore}{typeof u.avgScore === 'number' ? '%' : ''}</span>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-sm font-medium text-slate-700">
                            {u.examsPassed}/{u.examsTotal}
                          </span>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-sm font-bold text-amber-600">{u.totalPoints}</span>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-xs text-slate-500">
                            {new Date(u.created_date).toLocaleDateString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {usersWithProgress.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500">No users found</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Curriculum Tab */}
          <TabsContent value="curriculum" className="space-y-4">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Curriculum Overview</h3>
              <div className="space-y-4">
                {curriculumData.map((week) => {
                  const weekProgress = allProgress.filter(p => 
                    week.topics.some(t => t.id === p.lesson_id) && p.completed
                  ).length;
                  const totalPossible = activeUsers * week.topics.length;
                  const weekCompletionRate = totalPossible > 0 
                    ? ((weekProgress / totalPossible) * 100).toFixed(1)
                    : 0;

                  return (
                    <div key={week.week} className="border-2 border-slate-300 p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-slate-800">{week.title}</h4>
                          <p className="text-sm text-slate-600">{week.topics.length} lessons</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-[#2E0854]">{weekCompletionRate}%</p>
                          <p className="text-xs text-slate-500">completion rate</p>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-slate-200 border border-black">
                        <div
                          className="h-full bg-[#2E0854]"
                          style={{ width: `${weekCompletionRate}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-2">
                        {weekProgress} / {totalPossible} lessons completed across all users
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          {/* Engagement Tab */}
          <TabsContent value="engagement" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Top Performers</h3>
                <div className="space-y-3">
                  {usersWithProgress.slice(0, 5).map((u, index) => (
                    <div key={u.id} className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200">
                      <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-800">{u.full_name || 'Unknown'}</p>
                        <p className="text-xs text-slate-500">{u.totalPoints} points</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#2E0854]">{u.progressPercent}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Learning Trends</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-bold text-slate-800">High Engagement</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      {usersWithProgress.filter(u => u.progressPercent > 50).length} users ({((usersWithProgress.filter(u => u.progressPercent > 50).length / activeUsers) * 100).toFixed(0)}%) are over 50% complete
                    </p>
                  </div>

                  <div className="p-4 bg-amber-50 border-2 border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <span className="font-bold text-slate-800">Need Attention</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      {usersWithProgress.filter(u => u.progressPercent < 25).length} users have less than 25% progress
                    </p>
                  </div>

                  <div className="p-4 bg-sky-50 border-2 border-sky-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-5 h-5 text-sky-600" />
                      <span className="font-bold text-slate-800">Exam Performance</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      {examsPassed} out of {examsTaken} practice exams passed ({examPassRate}%)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}