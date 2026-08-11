// Generates personalized 40-question exams based on user's weakest quiz performance
import { allExamQuestions } from './examConfig';

/**
 * Analyzes quiz scores to identify weak domains
 * @param {Array} quizScores - Array of QuizScore entities
 * @returns {Array} - Array of {domain, avgScore} sorted by lowest score
 */
export const analyzeWeakDomains = (quizScores) => {
  if (!quizScores || quizScores.length === 0) return [];

  // Map week numbers to primary domains
  const weekToDomainMap = {
    1: ['Pathogens', 'High-Risk Populations', 'Active Managerial Control'],
    2: ['Personal Hygiene', 'Bare-Hand Contact'],
    3: ['Receiving', 'Storage', 'Flow of Food'],
    4: ['Cooking', 'Cooling', 'Reheating', 'Holding', 'Time/Temperature Control', 'Temperature Danger Zone'],
    5: ['Sanitation', 'Pest Control', 'Facility', 'Facilities, Cleaning & Sanitizing'],
    6: ['Management & Training', 'HACCP', 'Active Managerial Control'],
    7: ['Management & Training', 'Food Defense', 'Crisis Management'],
    8: ['Management & Training', 'Regulatory Compliance', 'Inspections'],
    9: ['Management & Training', 'Staff Training', 'Food Safety Culture'],
    10: ['Management & Training', 'Foodborne Microorganisms & Allergens', 'Preparation, Cooking & Serving']
  };

  // Calculate average score per week
  const weekScores = {};
  quizScores.forEach(quiz => {
    const week = quiz.week_number;
    if (!weekScores[week]) {
      weekScores[week] = { total: 0, count: 0 };
    }
    weekScores[week].total += quiz.score;
    weekScores[week].count += 1;
  });

  // Map to domains with average scores
  const domainScores = [];
  Object.entries(weekScores).forEach(([week, data]) => {
    const avgScore = data.total / data.count;
    const domains = weekToDomainMap[parseInt(week)] || [];
    domains.forEach(domain => {
      domainScores.push({ domain, avgScore, week: parseInt(week) });
    });
  });

  // Sort by lowest score (weakest areas first)
  return domainScores.sort((a, b) => a.avgScore - b.avgScore);
};

/**
 * Analyzes practice exam history to find domains with the most missed questions.
 * Exam metadata stores weak_domains keyed by the actual question domain names.
 * @param {Array} practiceExams - Array of PracticeExam entities
 * @returns {Array} - Array of {domain, misses} sorted by most misses
 */
export const analyzeExamWeakDomains = (practiceExams = []) => {
  const domainMisses = {};
  practiceExams.forEach(exam => {
    const weakDomains = exam.metadata?.weak_domains || {};
    Object.entries(weakDomains).forEach(([domain, count]) => {
      domainMisses[domain] = (domainMisses[domain] || 0) + count;
    });
  });
  return Object.entries(domainMisses)
    .sort((a, b) => b[1] - a[1])
    .map(([domain, misses]) => ({ domain, misses }));
};

/**
 * Generates a 40-question adaptive exam
 * @param {Array} quizScores - User's quiz history
 * @param {Array} practiceExams - User's practice exam history (per-domain misses)
 * @returns {Array} - 40 selected questions weighted toward weak areas
 */
export const generateAdaptiveExam = (quizScores, practiceExams = []) => {
  const weakDomains = analyzeWeakDomains(quizScores);
  const examWeakDomains = analyzeExamWeakDomains(practiceExams);
  
  // If no performance history at all, return random 40 questions
  if (weakDomains.length === 0 && examWeakDomains.length === 0) {
    return shuffleArray([...allExamQuestions]).slice(0, 40);
  }

  // Weight distribution: 60% weak areas, 40% comprehensive
  const weakQuestionCount = 24; // 60% of 40
  const comprehensiveCount = 16; // 40% of 40

  // Get domains user struggled with: quiz scores below 80% + domains missed on practice exams
  const strugglingDomains = [
    ...new Set([
      ...weakDomains.filter(d => d.avgScore < 80).map(d => d.domain),
      ...examWeakDomains.map(d => d.domain)
    ])
  ];

  // Get questions from weak domains
  const weakQuestions = allExamQuestions.filter(q => 
    strugglingDomains.includes(q.domain)
  );

  // Get remaining questions for comprehensive coverage
  const otherQuestions = allExamQuestions.filter(q => 
    !strugglingDomains.includes(q.domain)
  );

  // Build exam
  const selectedWeak = shuffleArray([...weakQuestions]).slice(0, weakQuestionCount);
  const selectedOther = shuffleArray([...otherQuestions]).slice(0, comprehensiveCount);

  // Combine and ensure exactly 40 questions
  let finalExam = [...selectedWeak, ...selectedOther];
  
  // If not enough weak questions, pad with comprehensive
  if (finalExam.length < 40) {
    const needed = 40 - finalExam.length;
    const usedIds = new Set(finalExam.map(q => q.id));
    const additionalQuestions = allExamQuestions
      .filter(q => !usedIds.has(q.id))
      .slice(0, needed);
    finalExam = [...finalExam, ...additionalQuestions];
  }

  // Shuffle final exam so weak areas aren't clustered
  return shuffleArray(finalExam).slice(0, 40);
};

/**
 * Fisher-Yates shuffle algorithm
 */
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Get summary of weak areas for display
 */
export const getWeakAreasSummary = (quizScores) => {
  const weakDomains = analyzeWeakDomains(quizScores);
  
  if (weakDomains.length === 0) {
    return {
      hasData: false,
      message: "Complete weekly quizzes to unlock personalized practice exams"
    };
  }

  const struggling = weakDomains.filter(d => d.avgScore < 80);
  
  if (struggling.length === 0) {
    return {
      hasData: true,
      message: "Great job! All domains above 80%",
      weakAreas: []
    };
  }

  return {
    hasData: true,
    message: `Focusing on ${struggling.length} weak area${struggling.length > 1 ? 's' : ''}`,
    weakAreas: struggling.slice(0, 5).map(d => ({
      domain: d.domain,
      score: Math.round(d.avgScore)
    }))
  };
};