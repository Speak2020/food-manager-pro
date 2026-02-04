import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Clock, TrendingUp } from 'lucide-react';

export default function TimeAnalytics({ studySessions, studyProgress, curriculumData }) {
  // Time by week
  const timeByWeek = curriculumData.map(week => {
    const weekLessons = week.topics.map(t => t.id);
    const weekProgress = studyProgress.filter(p => weekLessons.includes(p.lesson_id));
    
    // Estimate time based on lessons completed (rough estimate)
    const estimatedTime = weekProgress.length * 15; // Assume ~15 min per lesson
    
    return {
      name: `Week ${week.week}`,
      time: estimatedTime,
      lessons: weekProgress.length
    };
  });

  // Study sessions over time (last 30 days)
  const last30Days = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayTotal = studySessions
      .filter(s => s.session_date === dateStr)
      .reduce((sum, s) => sum + s.duration_minutes, 0);
    
    last30Days.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      minutes: dayTotal
    });
  }

  // Average study time
  const totalMinutes = studySessions.reduce((sum, s) => sum + s.duration_minutes, 0);
  const uniqueDays = new Set(studySessions.map(s => s.session_date)).size;
  const avgPerDay = uniqueDays > 0 ? Math.round(totalMinutes / uniqueDays) : 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800">Avg. Daily Study</h3>
          </div>
          <p className="text-4xl font-bold text-blue-600">{avgPerDay}</p>
          <p className="text-sm text-slate-600 mt-1">minutes per day</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-slate-800">Study Days</h3>
          </div>
          <p className="text-4xl font-bold text-green-600">{uniqueDays}</p>
          <p className="text-sm text-slate-600 mt-1">days active</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-800">Total Sessions</h3>
          </div>
          <p className="text-4xl font-bold text-purple-600">{studySessions.length}</p>
          <p className="text-sm text-slate-600 mt-1">study sessions</p>
        </div>
      </div>

      {/* Time by Week Chart */}
      <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Estimated Time by Week</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={timeByWeek}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="time" fill="#3b82f6">
              {timeByWeek.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={['#14b8a6', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-slate-500 mt-2 text-center">
          *Estimated based on completed lessons (≈15 min per lesson)
        </p>
      </div>

      {/* Daily Activity Chart */}
      <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Daily Study Activity (Last 30 Days)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={last30Days}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line type="monotone" dataKey="minutes" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}