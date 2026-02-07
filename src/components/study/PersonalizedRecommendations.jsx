import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  BookOpen, Brain, Target, ArrowRight, AlertCircle, Zap,
  CheckCircle, TrendingUp, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { curriculumData, flashcards } from '@/components/curriculum/curriculumData';

export default function PersonalizedRecommendations({ practiceExams, studyProgress }) {
  // Analyze most recent diagnostic or comprehensive exams
  const diagnosticExams = practiceExams.filter(e => 
    e.metadata?.weak_domains && 
    (e.exam_type === 'diagnostic' || e.exam_type === 'comprehensive' || e.total_questions >= 40)
  );

  if (diagnosticExams.length === 0) {
    return (
      <div className="bg-sky-50 border-4 border-sky-300 p-6">
        <div className="text-center">
          <Brain className="w-12 h-12 text-sky-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">
            Take a Diagnostic Test
          </h3>
          <p className="text-sm text-slate-600 mb-4">
            Complete a practice exam to get personalized study recommendations
          </p>
          <Link to={createPageUrl('PracticeExams')}>
            <Button className="bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
              Start Practice Exam
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Aggregate weak domains from recent exams
  const recentExams = diagnosticExams.slice(-3); // Last 3 exams
  const domainWeakness = {};
  
  recentExams.forEach(exam => {
    if (exam.metadata?.weak_domains) {
      Object.entries(exam.metadata.weak_domains).forEach(([domain, count]) => {
        domainWeakness[domain] = (domainWeakness[domain] || 0) + count;
      });
    }
  });

  // Sort by weakness (most incorrect first)
  const weakDomains = Object.entries(domainWeakness)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([domain, count]) => ({ domain, count }));

  // Map domains to curriculum weeks and lessons
  const domainToCurriculum = {
    'Foodborne Microorganisms & Allergens': { week: 1, topics: ['w1-pathogens', 'w1-allergens', 'w1-highrisk'] },
    'Personal Hygiene': { week: 2, topics: ['w2-handwashing', 'w2-health', 'w2-grooming'] },
    'Purchasing, Receiving & Storage': { week: 3, topics: ['w3-receiving', 'w3-storage', 'w3-labeling'] },
    'Preparation, Cooking & Serving': { week: 4, topics: ['w4-cooking', 'w4-cooling', 'w4-service'] },
    'Facilities, Cleaning & Sanitizing': { week: 5, topics: ['w5-cleaning', 'w5-pest', 'w5-facility'] },
    'Management & Training': { week: 1, topics: ['w1-manager'] }
  };

  // Map domains to flashcard categories
  const domainToFlashcards = {
    'Foodborne Microorganisms & Allergens': ['pathogens', 'definitions'],
    'Personal Hygiene': ['procedures', 'definitions'],
    'Purchasing, Receiving & Storage': ['procedures', 'definitions'],
    'Preparation, Cooking & Serving': ['temperatures', 'procedures'],
    'Facilities, Cleaning & Sanitizing': ['procedures', 'definitions'],
    'Management & Training': ['definitions', 'procedures']
  };

  // Get specific lesson recommendations
  const lessonRecommendations = [];
  const flashcardRecommendations = new Set();
  
  weakDomains.forEach(({ domain }) => {
    const mapping = domainToCurriculum[domain];
    if (mapping) {
      const weekData = curriculumData.find(w => w.week === mapping.week);
      if (weekData) {
        mapping.topics.forEach(topicId => {
          const topic = weekData.topics.find(t => t.id === topicId);
          if (topic) {
            const isCompleted = studyProgress.find(p => p.lesson_id === topicId && p.completed);
            lessonRecommendations.push({
              domain,
              week: mapping.week,
              topic,
              isCompleted: !!isCompleted
            });
          }
        });
      }
    }
    
    // Add flashcard categories
    const flashcardCats = domainToFlashcards[domain] || [];
    flashcardCats.forEach(cat => flashcardRecommendations.add(cat));
  });

  // Prioritize incomplete lessons
  lessonRecommendations.sort((a, b) => {
    if (a.isCompleted === b.isCompleted) return 0;
    return a.isCompleted ? 1 : -1;
  });

  // Calculate focus score
  const totalWrongAnswers = weakDomains.reduce((sum, d) => sum + d.count, 0);
  const averageScore = recentExams.reduce((sum, e) => sum + e.score, 0) / recentExams.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-amber-400 border-2 border-black flex items-center justify-center">
            <Brain className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Personalized Study Path</h2>
            <p className="text-purple-200 text-sm">Based on {recentExams.length} recent practice exam{recentExams.length > 1 ? 's' : ''}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 border-2 border-white/20 p-3 text-center">
            <p className="text-2xl font-bold">{Math.round(averageScore)}%</p>
            <p className="text-xs text-purple-200">Avg Score</p>
          </div>
          <div className="bg-white/10 border-2 border-white/20 p-3 text-center">
            <p className="text-2xl font-bold">{weakDomains.length}</p>
            <p className="text-xs text-purple-200">Weak Areas</p>
          </div>
          <div className="bg-white/10 border-2 border-white/20 p-3 text-center">
            <p className="text-2xl font-bold">{lessonRecommendations.filter(l => !l.isCompleted).length}</p>
            <p className="text-xs text-purple-200">To Review</p>
          </div>
        </div>
      </div>

      {/* Priority Focus Areas */}
      {weakDomains.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-6 h-6 text-orange-500" />
            <h3 className="text-xl font-bold text-slate-800">Priority Focus Areas</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            These domains had the most incorrect answers. Focus here for maximum improvement.
          </p>
          
          <div className="space-y-3">
            {weakDomains.map(({ domain, count }, idx) => {
              const percentage = Math.round((count / totalWrongAnswers) * 100);
              return (
                <div key={idx} className="bg-orange-50 border-2 border-orange-200 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-slate-800">{domain}</p>
                      <p className="text-xs text-slate-600">{count} incorrect answer{count > 1 ? 's' : ''} ({percentage}% of errors)</p>
                    </div>
                    <div className={`px-2 py-1 border-2 border-black text-xs font-bold ${
                      idx === 0 ? 'bg-red-400' : idx === 1 ? 'bg-orange-400' : 'bg-yellow-400'
                    }`}>
                      {idx === 0 ? 'HIGH' : idx === 1 ? 'MED' : 'LOW'} PRIORITY
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-200 border border-black">
                    <div 
                      className="h-full bg-orange-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Recommended Lessons */}
      {lessonRecommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-6 h-6 text-[#2E0854]" />
            <h3 className="text-xl font-bold text-slate-800">Recommended Lessons</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Review these lessons to strengthen your weak areas
          </p>
          
          <div className="space-y-3">
            {lessonRecommendations.slice(0, 6).map((rec, idx) => (
              <div key={idx} className={`p-4 border-2 ${
                rec.isCompleted ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-300'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 bg-slate-800 text-white border border-black">
                        WEEK {rec.week}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{rec.domain}</span>
                    </div>
                    <p className="font-bold text-slate-800 mb-1">{rec.topic.title}</p>
                    <p className="text-xs text-slate-600">{rec.topic.description}</p>
                  </div>
                  <Link to={createPageUrl(`WeekDetail?week=${rec.week}`)}>
                    <Button 
                      size="sm"
                      className={rec.isCompleted 
                        ? 'bg-green-400 hover:bg-green-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold'
                        : 'bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold'
                      }
                    >
                      {rec.isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Review
                        </>
                      ) : (
                        <>
                          <Target className="w-4 h-4 mr-1" />
                          Study
                        </>
                      )}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Flashcard Recommendations */}
      {flashcardRecommendations.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-amber-500" />
            <h3 className="text-xl font-bold text-slate-800">Recommended Flashcard Sets</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Practice these flashcard categories to reinforce weak areas
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Array.from(flashcardRecommendations).map((category, idx) => {
              const categoryData = {
                pathogens: { name: 'Big 6 Pathogens', icon: '🦠', color: 'from-red-400 to-orange-500', count: flashcards.pathogens.length },
                temperatures: { name: 'Critical Temperatures', icon: '🌡️', color: 'from-orange-400 to-amber-500', count: flashcards.temperatures.length },
                procedures: { name: 'Key Procedures', icon: '✅', color: 'from-sky-400 to-blue-500', count: flashcards.procedures.length },
                definitions: { name: 'Essential Terms', icon: '📚', color: 'from-purple-400 to-indigo-500', count: flashcards.definitions.length }
              }[category];

              if (!categoryData) return null;

              return (
                <div key={idx} className={`bg-gradient-to-r ${categoryData.color} border-4 border-black p-4`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl mb-1">{categoryData.icon}</p>
                      <p className="font-bold text-white text-sm mb-1">{categoryData.name}</p>
                      <p className="text-xs text-white/80">{categoryData.count} cards</p>
                    </div>
                    <Link to={createPageUrl('Flashcards')}>
                      <Button size="sm" className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
                        <Brain className="w-4 h-4 mr-1" />
                        Study
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Performance Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-green-500" />
          <h3 className="text-xl font-bold text-slate-800">Performance Insights</h3>
        </div>
        
        <div className="space-y-3">
          {averageScore >= 85 ? (
            <div className="bg-green-50 border-2 border-green-300 p-4 flex items-start gap-3">
              <Award className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-green-800">Excellent Progress!</p>
                <p className="text-sm text-green-700 mt-1">
                  Your average score of {Math.round(averageScore)}% shows strong understanding. Focus on consistency and you'll be exam-ready soon.
                </p>
              </div>
            </div>
          ) : averageScore >= 75 ? (
            <div className="bg-sky-50 border-2 border-sky-300 p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sky-800">Good Progress</p>
                <p className="text-sm text-sky-700 mt-1">
                  You're passing at {Math.round(averageScore)}%. Strengthen your weak areas to improve consistency.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 border-2 border-amber-300 p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-800">Keep Studying</p>
                <p className="text-sm text-amber-700 mt-1">
                  Current average: {Math.round(averageScore)}%. Focus on the recommended lessons and flashcards below to reach 75%+.
                </p>
              </div>
            </div>
          )}

          {/* Action Plan */}
          <div className="bg-slate-50 border-2 border-slate-300 p-4">
            <p className="font-bold text-slate-800 mb-2">📋 Your Action Plan</p>
            <ol className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#2E0854]">1.</span>
                <span>Review the {lessonRecommendations.filter(l => !l.isCompleted).length} recommended lessons above</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#2E0854]">2.</span>
                <span>Practice the {flashcardRecommendations.size} flashcard categories identified</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#2E0854]">3.</span>
                <span>Retake a practice exam in 2-3 days to measure improvement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#2E0854]">4.</span>
                <span>Aim for consistent 85%+ scores before scheduling your official exam</span>
              </li>
            </ol>
          </div>
        </div>
      </motion.div>

      {/* Take Another Exam CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-sky-400 to-blue-500 border-4 border-black p-6 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      >
        <Brain className="w-12 h-12 text-white mx-auto mb-3" />
        <h3 className="text-xl font-bold text-white mb-2">
          Ready to Test Your Progress?
        </h3>
        <p className="text-sm text-white/90 mb-4">
          After reviewing the recommended materials, take another practice exam to see your improvement
        </p>
        <Link to={createPageUrl('PracticeExams')}>
          <Button className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
            Take Another Practice Exam
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}