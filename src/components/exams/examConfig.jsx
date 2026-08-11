// Exam configuration, utility functions, and type definitions
// Imported by examQuestionsExpanded and pages

import { expandedExamQuestions } from './examQuestionsExpanded';
import { diagnosticTestQuestions } from './diagnosticTestQuestions';
import { training360Questions } from './training360Questions';

// Combined question bank
export const allExamQuestions = [
  ...expandedExamQuestions,
  ...diagnosticTestQuestions,
  ...training360Questions
];

// Get a random selection of 40 questions for full exam (realistic ServSafe format)
export const getFullExam = () => {
  const shuffled = [...expandedExamQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 40);
};

// Get 90-question comprehensive exam (uses all questions)
export const getComprehensiveExam = () => {
  return [...expandedExamQuestions].sort(() => 0.5 - Math.random());
};

// Domain-specific practice
export const getDomainExam = (domain) => {
  const domainQuestions = expandedExamQuestions.filter(q => q.domain === domain);
  return domainQuestions.sort(() => 0.5 - Math.random());
};

export const domains = [
  'Foodborne Microorganisms & Allergens',
  'Personal Hygiene',
  'Purchasing, Receiving & Storage',
  'Preparation, Cooking & Serving',
  'Facilities, Cleaning & Sanitizing',
  'Management & Training'
];

// Get questions by test type
export const getExamByType = (testType) => {
  switch(testType) {
    case 'official':
      // 90 questions from the full bank — mirrors the real ServSafe Manager exam
      return [...allExamQuestions].sort(() => 0.5 - Math.random()).slice(0, 90);
    case 'simulation':
      // Randomly pick 40 from the FULL combined bank for maximum variety
      return [...allExamQuestions].sort(() => 0.5 - Math.random()).slice(0, 40);
    case 'standard':
      return getFullExam(); // Random 40 from expanded
    case 'diagnostic':
      return [...diagnosticTestQuestions].sort(() => 0.5 - Math.random());
    case '360training':
      return [...training360Questions].sort(() => 0.5 - Math.random());
    case 'comprehensive':
      return [...allExamQuestions].sort(() => 0.5 - Math.random());
    default:
      return getFullExam();
  }
};

// Exam type configurations
export const examTypes = [
  {
    id: 'official',
    name: '🏆 Official Exam Simulator',
    description: 'The real deal — 90 questions, 2-hour timer, exactly like the actual ServSafe Manager certification exam',
    questionCount: 90,
    durationSeconds: 7200,
    duration: '2 hours',
    color: 'red',
    isSimulation: true
  },
  {
    id: 'simulation',
    name: '🎓 Certification Simulation',
    description: 'Randomly selects 40 questions from the full question bank — quick simulation with a 90-minute timer',
    questionCount: 40,
    durationSeconds: 5400,
    duration: '90 min',
    color: 'purple'
  },
  {
    id: 'standard',
    name: 'Standard Practice Exam',
    description: '40 core questions - realistic ServSafe format',
    questionCount: 40,
    durationSeconds: 5400,
    duration: '90 min',
    color: 'sky'
  },
  {
    id: 'diagnostic',
    name: 'ServSafe Diagnostic Test',
    description: 'Official 80-question diagnostic (7th Edition)',
    questionCount: 80,
    durationSeconds: 9000,
    duration: '2.5 hours',
    color: 'indigo'
  },
  {
    id: '360training',
    name: '360 Training Practice Exam',
    description: '80-question comprehensive food handler exam',
    questionCount: 80,
    durationSeconds: 9000,
    duration: '2.5 hours',
    color: 'green'
  },
  {
    id: 'comprehensive',
    name: 'Mega Practice Exam',
    description: 'All 290+ questions - ultimate challenge',
    questionCount: 292,
    durationSeconds: 14400,
    duration: '4 hours',
    color: 'amber'
  }
];