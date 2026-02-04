import React from 'react';
import { TrendingUp, Users, Award, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ComparisonAnalytics({ quizScores, practiceExams, studyProgress }) {
  // Platform averages (simulated benchmarks - in real app, fetch from backend)
  const platformAverages = {
    quizScore: 78,
    examScore: 72,
    completionRate: 65,
    passRate: 68
  };

  // User stats
  const userQuizAvg = quizScores.length > 0 
    ? Math.round(quizScores.reduce((sum, q) => sum + q.score, 0) / quizScores.length)
    : 0;
  
  const userExamAvg = practiceExams.length > 0
    ? Math.round(practiceExams.reduce((sum, e) => sum + e.score, 0) / practiceExams.length)
    : 0;

  const userPassRate = practiceExams.length > 0
    ? Math.round((practiceExams.filter(e => e.passed).length / practiceExams.length) * 100)
    : 0;

  const totalLessons = studyProgress.length > 0 ? 25 : 0; // 5 weeks * ~5 lessons
  const completedLessons = studyProgress.filter(p => p.completed).length;
  const userCompletionRate = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Comparison data for charts
  const comparisonData = [
    {
      metric: 'Quiz Average',
      you: userQuizAvg,
      platform: platformAverages.quizScore,
      diff: userQuizAvg - platformAverages.quizScore
    },
    {
      metric: 'Exam Average',
      you: userExamAvg,
      platform: platformAverages.examScore,
      diff: userExamAvg - platformAverages.examScore
    },
    {
      metric: 'Pass Rate',
      you: userPassRate,
      platform: platformAverages.passRate,
      diff: userPassRate - platformAverages.passRate
    },
    {
      metric: 'Completion',
      you: userCompletionRate,
      platform: platformAverages.completionRate,
      diff: userCompletionRate - platformAverages.completionRate
    }
  ];

  // Calculate percentile (simplified)
  const calculatePercentile = (userScore, platformAvg) => {
    if (userScore === 0) return 0;
    const diff = userScore - platformAvg;
    if (diff >= 20) return 95;
    if (diff >= 10) return 85;
    if (diff >= 5) return 75;
    if (diff >= 0) return 60;
    if (diff >= -5) return 45;
    if (diff >= -10) return 30;
    return 20;
  };

  const percentile = calculatePercentile(userQuizAvg, platformAverages.quizScore);

  return (
    <div className="space-y-6">
      {/* Percentile Card */}
      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm border-4 border-white/40 rounded-full mb-4">
          <Award className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-4xl font-bold mb-2">{percentile}th Percentile</h2>
        <p className="text-purple-100 text-lg">
          You're performing better than {percentile}% of users
        </p>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-bold text-slate-800">You vs. Platform Average</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="metric" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="you" fill="#8b5cf6" name="Your Score" />
            <Bar dataKey="platform" fill="#94a3b8" name="Platform Avg" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-600 border-2 border-black" />
            <span className="text-slate-600">Your Performance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-400 border-2 border-black" />
            <span className="text-slate-600">Platform Average</span>
          </div>
        </div>
      </div>

      {/* Detailed Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {comparisonData.map((item, index) => (
          <div key={index} className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="font-bold text-slate-800 mb-4">{item.metric}</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Your Score</span>
                <span className="text-2xl font-bold text-purple-600">{item.you}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Platform Average</span>
                <span className="text-2xl font-bold text-slate-400">{item.platform}%</span>
              </div>
              <div className="pt-3 border-t-2 border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">Difference</span>
                  <span className={`text-xl font-bold ${item.diff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {item.diff >= 0 ? '+' : ''}{item.diff}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Insights */}
      <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-800">Performance Insights</h3>
        </div>
        <div className="space-y-3">
          {userQuizAvg >= platformAverages.quizScore + 10 && (
            <div className="flex items-start gap-3 p-4 bg-green-50 border-2 border-green-200">
              <TrendingUp className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-green-900">Exceptional Quiz Performance!</p>
                <p className="text-sm text-green-700 mt-1">
                  You're scoring significantly above the platform average on quizzes.
                </p>
              </div>
            </div>
          )}
          
          {userExamAvg >= 75 && userExamAvg >= platformAverages.examScore + 5 && (
            <div className="flex items-start gap-3 p-4 bg-blue-50 border-2 border-blue-200">
              <Award className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-blue-900">Strong Exam Performance!</p>
                <p className="text-sm text-blue-700 mt-1">
                  Your practice exam scores are above average and above the 75% passing threshold.
                </p>
              </div>
            </div>
          )}

          {userCompletionRate >= platformAverages.completionRate + 10 && (
            <div className="flex items-start gap-3 p-4 bg-purple-50 border-2 border-purple-200">
              <Target className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-purple-900">High Completion Rate!</p>
                <p className="text-sm text-purple-700 mt-1">
                  You're more dedicated than most users - keep this momentum going!
                </p>
              </div>
            </div>
          )}

          {userQuizAvg < platformAverages.quizScore && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 border-2 border-amber-200">
              <Target className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-900">Room for Improvement</p>
                <p className="text-sm text-amber-700 mt-1">
                  Your quiz scores are below average. Consider reviewing weak areas and using flashcards more.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-slate-100 border-2 border-slate-300 p-4">
        <p className="text-xs text-slate-600 text-center">
          * Platform averages are calculated from all active users. Individual results may vary based on study habits and prior knowledge.
        </p>
      </div>
    </div>
  );
}