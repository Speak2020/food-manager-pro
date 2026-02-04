import React from 'react';
import { AlertCircle, TrendingDown, BookOpen, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';

export default function WeakAreasAnalytics({ quizScores, practiceExams, studyProgress, curriculumData }) {
  // Identify weak weeks based on quiz scores
  const weekPerformance = curriculumData.map(week => {
    const weekQuizzes = quizScores.filter(q => q.week_number === week.week);
    const avgScore = weekQuizzes.length > 0
      ? weekQuizzes.reduce((sum, q) => sum + q.score, 0) / weekQuizzes.length
      : null;
    
    const weekLessons = week.topics.map(t => t.id);
    const completedLessons = studyProgress.filter(p => weekLessons.includes(p.lesson_id) && p.completed).length;
    const completionRate = (completedLessons / weekLessons.length) * 100;

    return {
      week: week.week,
      title: week.title,
      avgScore,
      quizCount: weekQuizzes.length,
      completionRate,
      needsWork: avgScore !== null && avgScore < 75
    };
  });

  const weakWeeks = weekPerformance.filter(w => w.needsWork).sort((a, b) => a.avgScore - b.avgScore);
  const incompleteWeeks = weekPerformance.filter(w => w.completionRate < 100 && w.completionRate > 0);

  // Analyze practice exam performance
  const examsByDomain = practiceExams.filter(e => e.domain).reduce((acc, exam) => {
    if (!acc[exam.domain]) {
      acc[exam.domain] = [];
    }
    acc[exam.domain].push(exam.score);
    return acc;
  }, {});

  const domainPerformance = Object.entries(examsByDomain).map(([domain, scores]) => ({
    domain,
    avgScore: scores.reduce((sum, s) => sum + s, 0) / scores.length,
    attempts: scores.length
  })).sort((a, b) => a.avgScore - b.avgScore);

  const weakDomains = domainPerformance.filter(d => d.avgScore < 75);

  // Recent low scores
  const recentLowScores = [...quizScores, ...practiceExams]
    .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))
    .filter(item => item.score < 75)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {(weakWeeks.length > 0 || weakDomains.length > 0) && (
        <div className="bg-amber-100 border-4 border-amber-600 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-900 text-lg mb-2">Areas Needing Attention</h3>
              <p className="text-amber-800 text-sm">
                We've identified {weakWeeks.length + weakDomains.length} areas where focused review could improve your performance.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Weak Weeks */}
      {weakWeeks.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-bold text-slate-800">Weeks Below 75% Average</h3>
          </div>
          <div className="space-y-3">
            {weakWeeks.map(week => (
              <div key={week.week} className="flex items-center justify-between p-4 bg-red-50 border-2 border-red-200">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">Week {week.week}: {week.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Average Score: <span className="font-bold text-red-600">{Math.round(week.avgScore)}%</span>
                    {' • '}
                    {week.quizCount} quiz{week.quizCount !== 1 ? 'zes' : ''} taken
                  </p>
                </div>
                <Link to={createPageUrl(`WeekDetail?week=${week.week}`)}>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 border-2 border-black min-h-11 text-sm">
                    Review Week
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weak Domains */}
      {weakDomains.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-bold text-slate-800">Weak Exam Domains</h3>
          </div>
          <div className="space-y-3">
            {weakDomains.map(domain => (
              <div key={domain.domain} className="flex items-center justify-between p-4 bg-orange-50 border-2 border-orange-200">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">{domain.domain}</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Average Score: <span className="font-bold text-orange-600">{Math.round(domain.avgScore)}%</span>
                    {' • '}
                    {domain.attempts} attempt{domain.attempts !== 1 ? 's' : ''}
                  </p>
                </div>
                <Link to={createPageUrl('PracticeExams')}>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700 border-2 border-black min-h-11 text-sm">
                    Practice Domain
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Incomplete Weeks */}
      {incompleteWeeks.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-800">Incomplete Weeks</h3>
          </div>
          <div className="space-y-3">
            {incompleteWeeks.map(week => (
              <div key={week.week} className="flex items-center justify-between p-4 bg-blue-50 border-2 border-blue-200">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">Week {week.week}: {week.title}</h4>
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-600">Completion</span>
                      <span className="text-xs font-bold text-blue-600">{Math.round(week.completionRate)}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 border border-slate-300">
                      <div 
                        className="h-full bg-blue-500 transition-all"
                        style={{ width: `${week.completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
                <Link to={createPageUrl(`WeekDetail?week=${week.week}`)}>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 border-2 border-black ml-4 min-h-11 text-sm">
                    Continue
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Low Scores */}
      {recentLowScores.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-slate-600" />
            <h3 className="text-lg font-bold text-slate-800">Recent Scores Below 75%</h3>
          </div>
          <div className="space-y-2">
            {recentLowScores.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200">
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">
                    {item.quiz_type ? `${item.quiz_type} Quiz` : 'Practice Exam'}
                    {item.week_number && ` - Week ${item.week_number}`}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(item.created_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-red-600">{Math.round(item.score)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Success Message */}
      {weakWeeks.length === 0 && weakDomains.length === 0 && recentLowScores.length === 0 && (
        <div className="bg-green-100 border-4 border-green-600 p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 border-4 border-black rounded-full mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-green-900 mb-2">Excellent Performance!</h3>
          <p className="text-green-800">
            You're performing well across all areas. Keep up the great work!
          </p>
        </div>
      )}
    </div>
  );
}