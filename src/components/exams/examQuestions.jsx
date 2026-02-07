// Comprehensive ServSafe Practice Exam Questions
import { diagnosticTestQuestions } from './diagnosticTestQuestions';
import { training360Questions } from './training360Questions';

// Original 40-question exam bank
export const examQuestions = [
  // Pathogens & Foodborne Illness (Week 1)
  {
    id: 'q1',
    domain: 'Pathogens',
    question: 'Which of the following is the most common cause of foodborne illness?',
    options: ['Salmonella Typhi', 'Norovirus', 'E. coli O157:H7', 'Hepatitis A'],
    correct: 1,
    explanation: 'Norovirus is responsible for the majority of foodborne illness cases in the United States.'
  },
  {
    id: 'q2',
    domain: 'Pathogens',
    question: 'An employee diagnosed with Hepatitis A must be:',
    options: ['Restricted from food handling', 'Excluded from work', 'Allowed to work with gloves', 'Monitored daily'],
    correct: 1,
    explanation: 'Hepatitis A is one of the Big 6 pathogens requiring immediate exclusion from work.'
  },
  {
    id: 'q3',
    domain: 'Pathogens',
    question: 'Which pathogen is associated with undercooked ground beef?',
    options: ['Shigella', 'E. coli O157:H7', 'Norovirus', 'Salmonella Typhi'],
    correct: 1,
    explanation: 'E. coli O157:H7 is commonly found in undercooked ground beef and must be cooked to 155°F.'
  },
  {
    id: 'q4',
    domain: 'High-Risk Populations',
    question: 'Which population is considered highly susceptible to foodborne illness?',
    options: ['Teenagers', 'Adults 25-40', 'Pregnant women', 'College students'],
    correct: 2,
    explanation: 'Pregnant women have compromised immune systems and are highly susceptible to foodborne illness.'
  },
  
  // Personal Hygiene (Week 2)
  {
    id: 'q5',
    domain: 'Personal Hygiene',
    question: 'How long should the entire handwashing process take?',
    options: ['10 seconds', '20 seconds', '30 seconds', '60 seconds'],
    correct: 1,
    explanation: 'The complete handwashing process should take about 20 seconds, with 10-15 seconds of scrubbing.'
  },
  {
    id: 'q6',
    domain: 'Personal Hygiene',
    question: 'An employee with vomiting and diarrhea should be:',
    options: ['Restricted to non-food tasks', 'Excluded from work', 'Required to wear double gloves', 'Monitored every 2 hours'],
    correct: 1,
    explanation: 'Vomiting and diarrhea are symptoms requiring immediate exclusion from work.'
  },
  {
    id: 'q7',
    domain: 'Personal Hygiene',
    question: 'Which jewelry is permitted in food preparation areas?',
    options: ['Wristwatch', 'Plain wedding band', 'Medical bracelet', 'Earrings'],
    correct: 1,
    explanation: 'Only a plain wedding band is allowed. All other jewelry must be removed.'
  },
  {
    id: 'q8',
    domain: 'Personal Hygiene',
    question: 'When must food handlers wash their hands?',
    options: ['Before starting work', 'After handling raw meat', 'After using the restroom', 'All of the above'],
    correct: 3,
    explanation: 'Food handlers must wash hands before work, after handling raw foods, after restroom use, and many other times.'
  },
  {
    id: 'q9',
    domain: 'Personal Hygiene',
    question: 'What is the minimum water temperature for handwashing?',
    options: ['80°F', '100°F', '110°F', '120°F'],
    correct: 1,
    explanation: 'Water for handwashing must be at least 100°F (38°C).'
  },

  // Receiving & Storage (Week 3)
  {
    id: 'q10',
    domain: 'Receiving',
    question: 'Cold TCS food must be received at what temperature?',
    options: ['45°F or lower', '41°F or lower', '50°F or lower', '32°F or lower'],
    correct: 1,
    explanation: 'Cold TCS foods must be received at 41°F (5°C) or lower.'
  },
  {
    id: 'q11',
    domain: 'Storage',
    question: 'Where should raw poultry be stored in the refrigerator?',
    options: ['Top shelf', 'Second shelf', 'Third shelf', 'Bottom shelf'],
    correct: 3,
    explanation: 'Raw poultry requires the highest cooking temperature (165°F), so it goes on the bottom shelf.'
  },
  {
    id: 'q12',
    domain: 'Storage',
    question: 'Ready-to-eat TCS food prepared in-house can be stored for how many days at 41°F?',
    options: ['3 days', '5 days', '7 days', '10 days'],
    correct: 2,
    explanation: 'The 7-day rule: Ready-to-eat TCS food can be stored for a maximum of 7 days at 41°F or lower.'
  },
  {
    id: 'q13',
    domain: 'Storage',
    question: 'What does FIFO stand for?',
    options: ['First In, Fast Out', 'First In, First Out', 'Food In, Food Out', 'Fresh In, Fresh Out'],
    correct: 1,
    explanation: 'FIFO means First In, First Out - use older products before newer ones.'
  },
  {
    id: 'q14',
    domain: 'Storage',
    question: 'What is a valid reason to reject a food delivery?',
    options: ['Food at 50°F', 'Dented cans', 'Ice crystals on frozen food', 'All of the above'],
    correct: 3,
    explanation: 'All of these are valid reasons to reject a delivery: incorrect temperature, damaged packaging, and signs of thawing/refreezing.'
  },

  // Cooking, Cooling, Reheating (Week 4)
  {
    id: 'q15',
    domain: 'Cooking',
    question: 'What is the minimum internal cooking temperature for poultry?',
    options: ['145°F for 15 seconds', '155°F for 17 seconds', '165°F for 1 second', '175°F for 1 second'],
    correct: 2,
    explanation: 'Poultry must reach 165°F (74°C) for at least 1 second.'
  },
  {
    id: 'q16',
    domain: 'Cooking',
    question: 'Ground beef must be cooked to what internal temperature?',
    options: ['145°F for 15 seconds', '155°F for 17 seconds', '165°F for 1 second', '135°F'],
    correct: 1,
    explanation: 'Ground meat must reach 155°F (68°C) for 17 seconds to kill harmful bacteria.'
  },
  {
    id: 'q17',
    domain: 'Cooking',
    question: 'What is the minimum internal cooking temperature for fish?',
    options: ['135°F', '145°F for 15 seconds', '155°F for 17 seconds', '165°F for 1 second'],
    correct: 1,
    explanation: 'Seafood, including fish, must be cooked to 145°F (63°C) for 15 seconds.'
  },
  {
    id: 'q18',
    domain: 'Cooling',
    question: 'In two-stage cooling, food must be cooled from 135°F to 70°F in how much time?',
    options: ['1 hour', '2 hours', '4 hours', '6 hours'],
    correct: 1,
    explanation: 'Stage 1 of cooling requires food to go from 135°F to 70°F within 2 hours.'
  },
  {
    id: 'q19',
    domain: 'Cooling',
    question: 'What is the total maximum time allowed for the entire two-stage cooling process?',
    options: ['2 hours', '4 hours', '6 hours', '8 hours'],
    correct: 2,
    explanation: 'The complete cooling process (135°F to 41°F) must be completed within 6 hours total.'
  },
  {
    id: 'q20',
    domain: 'Reheating',
    question: 'Food must be reheated to what temperature and in how much time?',
    options: ['155°F in 1 hour', '165°F in 2 hours', '145°F in 2 hours', '135°F in 4 hours'],
    correct: 1,
    explanation: 'Food must be reheated to 165°F within 2 hours.'
  },
  {
    id: 'q21',
    domain: 'Holding',
    question: 'What is the minimum temperature for hot holding?',
    options: ['125°F', '135°F', '145°F', '155°F'],
    correct: 1,
    explanation: 'Hot foods must be held at 135°F (57°C) or higher.'
  },
  {
    id: 'q22',
    domain: 'Holding',
    question: 'What is the maximum temperature for cold holding?',
    options: ['32°F', '41°F', '45°F', '50°F'],
    correct: 1,
    explanation: 'Cold foods must be held at 41°F (5°C) or lower.'
  },
  {
    id: 'q23',
    domain: 'Temperature Danger Zone',
    question: 'What is the Temperature Danger Zone?',
    options: ['32°F - 100°F', '41°F - 135°F', '50°F - 150°F', '40°F - 140°F'],
    correct: 1,
    explanation: 'The Temperature Danger Zone is 41°F to 135°F where bacteria multiply rapidly.'
  },

  // Sanitation & Facility (Week 5)
  {
    id: 'q24',
    domain: 'Sanitation',
    question: 'What is the correct order for manual warewashing?',
    options: [
      'Wash, Rinse, Scrape, Sanitize, Dry',
      'Scrape, Wash, Rinse, Sanitize, Air Dry',
      'Rinse, Wash, Sanitize, Scrape, Dry',
      'Sanitize, Wash, Rinse, Air Dry'
    ],
    correct: 1,
    explanation: 'The correct order is: Scrape, Wash, Rinse, Sanitize, Air Dry.'
  },
  {
    id: 'q25',
    domain: 'Sanitation',
    question: 'What is the minimum hot water temperature for sanitizing in a 3-compartment sink?',
    options: ['145°F', '155°F', '165°F', '171°F'],
    correct: 3,
    explanation: 'Hot water sanitizing requires water at 171°F (77°C) for at least 30 seconds.'
  },
  {
    id: 'q26',
    domain: 'Sanitation',
    question: 'What is the correct concentration for chlorine sanitizer?',
    options: ['25-50 ppm', '50-99 ppm', '100-200 ppm', '200-400 ppm'],
    correct: 1,
    explanation: 'Chlorine sanitizer should be between 50-99 ppm.'
  },
  {
    id: 'q27',
    domain: 'Sanitation',
    question: 'What is the correct concentration for quaternary ammonium (quat) sanitizer?',
    options: ['25-50 ppm', '50-99 ppm', '100-200 ppm', '200-400 ppm'],
    correct: 3,
    explanation: 'Quat sanitizer should be between 200-400 ppm.'
  },
  {
    id: 'q28',
    domain: 'Pest Control',
    question: 'Who should apply pesticides in a food establishment?',
    options: ['Any trained employee', 'The manager', 'A licensed PCO', 'Kitchen supervisor'],
    correct: 2,
    explanation: 'Only a licensed Pest Control Operator (PCO) should apply pesticides.'
  },
  {
    id: 'q29',
    domain: 'Facility',
    question: 'What is an air gap used for?',
    options: ['Ventilation', 'Preventing backflow', 'Cooling food', 'Pest control'],
    correct: 1,
    explanation: 'An air gap prevents backflow of contaminated water into the clean water supply.'
  },
  {
    id: 'q30',
    domain: 'Facility',
    question: 'How many foot-candles of light are required in food prep areas?',
    options: ['10', '20', '50', '100'],
    correct: 2,
    explanation: 'Food prep areas require 50 foot-candles of light.'
  },

  // Additional Critical Questions
  {
    id: 'q31',
    domain: 'Cross-Contamination',
    question: 'Which is the best way to prevent cross-contamination?',
    options: [
      'Use the same cutting board for all foods',
      'Store raw and ready-to-eat foods separately',
      'Wash hands once per shift',
      'Use hot water only'
    ],
    correct: 1,
    explanation: 'Storing raw and ready-to-eat foods separately prevents cross-contamination.'
  },
  {
    id: 'q32',
    domain: 'Time/Temperature Control',
    question: 'TCS foods left in the danger zone for more than 4 hours should be:',
    options: ['Reheated immediately', 'Refrigerated', 'Discarded', 'Served immediately'],
    correct: 2,
    explanation: 'TCS foods in the danger zone for more than 4 hours must be discarded.'
  },
  {
    id: 'q33',
    domain: 'Allergens',
    question: 'What is the best way to prevent allergic reactions?',
    options: [
      'Cook food thoroughly',
      'Avoid cross-contact with allergens',
      'Use fresh ingredients',
      'Refrigerate promptly'
    ],
    correct: 1,
    explanation: 'Preventing cross-contact with allergens is crucial to prevent allergic reactions.'
  },
  {
    id: 'q34',
    domain: 'Active Managerial Control',
    question: 'What is Active Managerial Control?',
    options: [
      'Hiring more staff',
      'Proactively preventing food safety hazards',
      'Increasing food prices',
      'Reducing portion sizes'
    ],
    correct: 1,
    explanation: 'Active Managerial Control means taking proactive steps to identify and prevent food safety hazards.'
  },
  {
    id: 'q35',
    domain: 'HACCP',
    question: 'What does HACCP stand for?',
    options: [
      'Hazard Analysis Critical Control Point',
      'Health and Cleanliness Control Program',
      'Hygiene and Cooking Control Point',
      'Hazard Avoidance and Cleaning Protocol'
    ],
    correct: 0,
    explanation: 'HACCP stands for Hazard Analysis Critical Control Point.'
  },
  {
    id: 'q36',
    domain: 'Flow of Food',
    question: 'What is the flow of food?',
    options: [
      'The path food takes from purchasing to service',
      'The speed of service',
      'The movement of staff',
      'The cleaning schedule'
    ],
    correct: 0,
    explanation: 'The flow of food is the path food takes through the establishment from purchasing to service.'
  },
  {
    id: 'q37',
    domain: 'Bare-Hand Contact',
    question: 'When is bare-hand contact with ready-to-eat food allowed?',
    options: [
      'When hands are washed',
      'When food will be cooked',
      'Never recommended',
      'During busy periods'
    ],
    correct: 2,
    explanation: 'Bare-hand contact with ready-to-eat food is never recommended to prevent pathogen transmission.'
  },
  {
    id: 'q38',
    domain: 'Thermometers',
    question: 'How often should thermometers be calibrated?',
    options: ['Daily', 'Weekly', 'Monthly', 'Before each shift'],
    correct: 0,
    explanation: 'Thermometers should be calibrated daily to ensure accurate readings.'
  },
  {
    id: 'q39',
    domain: 'Food Defense',
    question: 'Which is a food defense concern?',
    options: ['Cross-contamination', 'Intentional contamination', 'Improper cooling', 'Poor hygiene'],
    correct: 1,
    explanation: 'Food defense focuses on preventing intentional contamination of food.'
  },
  {
    id: 'q40',
    domain: 'Emergency Procedures',
    question: 'During a suspected foodborne illness outbreak, what should you do first?',
    options: [
      'Continue normal operations',
      'Isolate and label suspected food',
      'Discard all food',
      'Close the establishment'
    ],
    correct: 1,
    explanation: 'First step is to isolate and label any suspected contaminated food to prevent further service.'
  }
];

// Full exam: 40 questions, 90 minutes
export const getFullExam = () => {
  return [...examQuestions];
};

// Domain-specific practice: 10 questions per domain
export const getDomainExam = (domain) => {
  const domainQuestions = examQuestions.filter(q => q.domain === domain);
  return domainQuestions.slice(0, 10);
};

export const domains = [
  'Pathogens',
  'Personal Hygiene',
  'Receiving',
  'Storage',
  'Cooking',
  'Cooling',
  'Reheating',
  'Holding',
  'Sanitation',
  'Facility'
];

// Combined question banks
export const allExamQuestions = [
  ...examQuestions,
  ...diagnosticTestQuestions,
  ...training360Questions
];

// Get questions by test type
export const getExamByType = (testType) => {
  switch(testType) {
    case 'standard':
      return examQuestions;
    case 'diagnostic':
      return diagnosticTestQuestions;
    case '360training':
      return training360Questions;
    case 'comprehensive':
      return allExamQuestions;
    default:
      return examQuestions;
  }
};

// Exam type configurations
export const examTypes = [
  {
    id: 'standard',
    name: 'Standard Practice Exam',
    description: '40 core questions covering all domains',
    questionCount: 40,
    color: 'sky'
  },
  {
    id: 'diagnostic',
    name: 'ServSafe Diagnostic Test',
    description: 'Official 80-question diagnostic (7th Edition)',
    questionCount: 80,
    color: 'purple'
  },
  {
    id: '360training',
    name: '360 Training Practice Exam',
    description: '80-question comprehensive food handler exam',
    questionCount: 80,
    color: 'green'
  },
  {
    id: 'comprehensive',
    name: 'Mega Practice Exam',
    description: 'All 200 questions - ultimate challenge',
    questionCount: 200,
    color: 'amber'
  }
];