import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function ExamAnalysis({ questions, answers, onRetry, onExit }) {
  // Calculate domain performance
  const domainPerformance = {};
  
  questions.forEach((q) => {
    if (!domainPerformance[q.domain]) {
      domainPerformance[q.domain] = {
        total: 0,
        correct: 0
      };
    }
    domainPerformance[q.domain].total++;
    if (answers[q.id] === q.correct) {
      domainPerformance[q.domain].correct++;
    }
  });

  // Convert to array and calculate percentages
  const domainStats = Object.entries(domainPerformance).map(([domain, stats]) => ({
    domain,
    correct: stats.correct,
    total: stats.total,
    percentage: Math.round((stats.correct / stats.total) * 100),
    needsWork: (stats.correct / stats.total) < 0.75
  })).sort((a, b) => a.percentage - b.percentage);

  // Overall stats
  const totalCorrect = questions.filter(q => answers[q.id] === q.correct).length;
  const totalScore = Math.round((totalCorrect / questions.length) * 100);
  const passed = totalScore >= 75;

  // Identify weak areas (below 75%)
  const weakAreas = domainStats.filter(d => d.needsWork);
  const strongAreas = domainStats.filter(d => !d.needsWork);

  return (
    <div className="space-y-6">
      {/* Overall Performance */}
      <div className={`border-4 border-black p-6 ${passed ? 'bg-green-100' : 'bg-red-100'}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Overall Performance</h2>
          <div className={`text-4xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
            {totalScore}%
          </div>
        </div>
        <Progress value={totalScore} className="h-4 border-2 border-black" />
        <p className="mt-3 text-sm font-medium">
          {totalCorrect} out of {questions.length} questions correct
        </p>
      </div>

      {/* Weak Areas Alert */}
      {weakAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-100 border-4 border-black p-6"
        >
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Areas Needing Improvement</h3>
              <p className="text-sm text-slate-700 mb-3">
                Focus your study on these domains to improve your score
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {weakAreas.map((stat) => (
              <div key={stat.domain} className="bg-white border-2 border-black p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-800">{stat.domain}</span>
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="font-bold text-red-600">{stat.percentage}%</span>
                  </div>
                </div>
                <Progress value={stat.percentage} className="h-2 border border-black" />
                <p className="text-xs text-slate-600 mt-2">
                  {stat.correct}/{stat.total} correct - Review curriculum Week materials
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Strong Areas */}
      {strongAreas.length > 0 && (
        <div className="bg-white border-4 border-black p-6">
          <div className="flex items-start gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Strong Performance Areas</h3>
              <p className="text-sm text-slate-700 mb-3">
                You demonstrated mastery in these domains
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {strongAreas.map((stat) => (
              <div key={stat.domain} className="bg-green-50 border-2 border-green-300 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-800 text-sm">{stat.domain}</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-bold text-green-600">{stat.percentage}%</span>
                  </div>
                </div>
                <Progress value={stat.percentage} className="h-2 border border-green-400" />
                <p className="text-xs text-slate-600 mt-2">
                  {stat.correct}/{stat.total} correct
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complete Domain Breakdown */}
      <div className="bg-white border-4 border-black p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          Complete Domain Breakdown
        </h3>
        <div className="space-y-4">
          {domainStats.map((stat, index) => (
            <motion.div
              key={stat.domain}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border-2 border-slate-300 p-4 rounded"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-800">{stat.domain}</span>
                <span className={`font-bold ${stat.needsWork ? 'text-red-600' : 'text-green-600'}`}>
                  {stat.correct}/{stat.total} ({stat.percentage}%)
                </span>
              </div>
              <Progress 
                value={stat.percentage} 
                className={`h-2 border ${stat.needsWork ? 'border-red-300' : 'border-green-300'}`}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Study Recommendations */}
      <div className="bg-sky-100 border-4 border-black p-6">
        <h3 className="text-xl font-bold mb-4">📚 Study Recommendations</h3>
        <ul className="space-y-2 text-sm">
          {weakAreas.length > 0 ? (
            <>
              <li className="flex items-start gap-2">
                <span className="text-[#5B21B6] font-bold">1.</span>
                <span>Review curriculum content for: <strong>{weakAreas.map(a => a.domain).join(', ')}</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#5B21B6] font-bold">2.</span>
                <span>Practice domain-specific quizzes for weak areas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#5B21B6] font-bold">3.</span>
                <span>Use flashcards to reinforce key concepts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#5B21B6] font-bold">4.</span>
                <span>Retake this exam after studying to track improvement</span>
              </li>
            </>
          ) : (
            <>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Excellent work! You scored above 75% in all domains.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Continue practicing full exams to maintain your knowledge.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>You're ready for the actual ServSafe Manager exam!</span>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={onRetry}
          className="flex-1 bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold py-6"
        >
          Retake Exam
        </Button>
        <Button
          onClick={onExit}
          variant="outline"
          className="flex-1 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold py-6"
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}