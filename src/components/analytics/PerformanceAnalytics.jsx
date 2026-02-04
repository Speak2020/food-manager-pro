import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Target, Award } from 'lucide-react';

export default function PerformanceAnalytics({ quizScores, practiceExams, flashcardProgress }) {
  // Quiz performance over time
  const quizPerformance = [...quizScores]
    .sort((a, b) => new Date(a.created_date) - new Date(b.created_date))
    .map((quiz, index) => ({
      attempt: index + 1,
      score: quiz.score,
      week: `Week ${quiz.week_number}`,
      date: new Date(quiz.created_date).toLocaleDateString()
    }));

  // Practice exam performance
  const examPerformance = [...practiceExams]
    .sort((a, b) => new Date(a.created_date) - new Date(b.created_date))
    .map((exam, index) => ({
      attempt: index + 1,
      score: exam.score,
      passed: exam.passed,
      type: exam.exam_type,
      date: new Date(exam.created_date).toLocaleDateString()
    }));

  // Flashcard mastery
  const cardsByCategory = {
    pathogens: flashcardProgress.filter(f => f.category === 'pathogens'),
    temperatures: flashcardProgress.filter(f => f.category === 'temperatures'),
    procedures: flashcardProgress.filter(f => f.category === 'procedures'),
    definitions: flashcardProgress.filter(f => f.category === 'definitions')
  };

  const categoryData = Object.entries(cardsByCategory).map(([category, cards]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    mastered: cards.filter(c => c.mastered || c.mastery_level === 'known').length,
    learning: cards.filter(c => c.mastery_level === 'learning').length,
    needs_review: cards.filter(c => c.mastery_level === 'needs_review' || !c.mastery_level).length
  }));

  // Calculate stats
  const avgQuizScore = quizScores.length > 0 
    ? Math.round(quizScores.reduce((sum, q) => sum + q.score, 0) / quizScores.length) 
    : 0;
  const avgExamScore = practiceExams.length > 0
    ? Math.round(practiceExams.reduce((sum, e) => sum + e.score, 0) / practiceExams.length)
    : 0;
  const totalMastered = flashcardProgress.filter(f => f.mastered || f.mastery_level === 'known').length;

  return (
    <div className="space-y-6">
      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-slate-800">Quiz Average</h3>
          </div>
          <p className="text-4xl font-bold text-green-600">{avgQuizScore}%</p>
          <p className="text-sm text-slate-600 mt-1">{quizScores.length} quizzes</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-slate-800">Exam Average</h3>
          </div>
          <p className="text-4xl font-bold text-amber-600">{avgExamScore}%</p>
          <p className="text-sm text-slate-600 mt-1">{practiceExams.length} exams</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800">Cards Mastered</h3>
          </div>
          <p className="text-4xl font-bold text-blue-600">{totalMastered}</p>
          <p className="text-sm text-slate-600 mt-1">flashcards</p>
        </div>
      </div>

      {/* Quiz Progression */}
      {quizPerformance.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quiz Score Progression</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={quizPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="attempt" label={{ value: 'Attempt #', position: 'insideBottom', offset: -5 }} />
              <YAxis domain={[0, 100]} label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 border-2 border-black" />
              <span className="text-slate-600">Below 75% (Needs Work)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 border-2 border-black" />
              <span className="text-slate-600">75%+ (Passing)</span>
            </div>
          </div>
        </div>
      )}

      {/* Practice Exam Performance */}
      {examPerformance.length > 0 && (
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Practice Exam Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={examPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="attempt" label={{ value: 'Exam #', position: 'insideBottom', offset: -5 }} />
              <YAxis domain={[0, 100]} label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="score" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center">
            <p className="text-sm text-slate-600">
              Pass Rate: <span className="font-bold text-green-600">
                {Math.round((examPerformance.filter(e => e.passed).length / examPerformance.length) * 100)}%
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Flashcard Mastery by Category */}
      <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Flashcard Mastery by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis label={{ value: 'Number of Cards', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="mastered" stackId="a" fill="#10b981" name="Mastered" />
            <Bar dataKey="learning" stackId="a" fill="#f59e0b" name="Learning" />
            <Bar dataKey="needs_review" stackId="a" fill="#ef4444" name="Needs Review" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}