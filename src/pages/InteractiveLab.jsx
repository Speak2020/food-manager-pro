import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Brain, ArrowLeft, Zap, Trophy, Target, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InteractiveLearning from '@/components/interactive/InteractiveLearning';

const interactiveModules = [
  {
    id: 'temperature-control',
    title: 'Temperature Control Master',
    description: 'Master critical cooking and holding temperatures',
    quiz: {
      title: "Temperature Control Quiz",
      questions: [
        {
          question: "What temperature must ground beef reach when cooking?",
          options: ["145°F for 15 sec", "155°F for 17 sec", "165°F for 1 sec", "135°F"],
          correct: 1,
          explanation: "Ground meat must reach 155°F (68°C) for 17 seconds to eliminate pathogens."
        },
        {
          question: "Hot food must be held at what minimum temperature?",
          options: ["125°F", "135°F", "145°F", "155°F"],
          correct: 1,
          explanation: "Hot foods must be held at 135°F or higher to prevent bacterial growth."
        },
        {
          question: "In Stage 1 of cooling, food must go from 135°F to 70°F in:",
          options: ["1 hour", "2 hours", "4 hours", "6 hours"],
          correct: 1,
          explanation: "Stage 1 of two-stage cooling requires reaching 70°F within 2 hours."
        },
        {
          question: "What is the maximum temperature for cold holding?",
          options: ["32°F", "41°F", "45°F", "50°F"],
          correct: 1,
          explanation: "Cold TCS foods must be held at 41°F (5°C) or lower."
        }
      ]
    },
    hazards: {
      scenario: "You're conducting a temperature audit. Categorize these temperature-related hazards.",
      hazards: [
        { id: 't1', name: 'Chicken held at 130°F', correctZone: 'biological', explanation: 'Below 135°F allows bacterial growth' },
        { id: 't2', name: 'Thermometer with cracked glass', correctZone: 'physical', explanation: 'Broken glass can contaminate food' },
        { id: 't3', name: 'Sanitizer at wrong temp', correctZone: 'chemical', explanation: 'Improper chemical use is a chemical hazard' },
        { id: 't4', name: 'Soup cooling on counter', correctZone: 'biological', explanation: 'Room temp cooling allows pathogen growth' },
        { id: 't5', name: 'Mercury from old thermometer', correctZone: 'chemical', explanation: 'Mercury is a toxic chemical contaminant' },
        { id: 't6', name: 'Food in danger zone 3 hours', correctZone: 'biological', explanation: 'Extended time in danger zone = bacterial growth' }
      ]
    },
    scenario: {
      title: "Cooling Crisis",
      steps: [
        {
          situation: "It's 2:00 PM. You just finished cooking a large pot of chili (at 165°F). How should you cool it?",
          choices: [
            { text: "Leave it on the counter to cool naturally", isCorrect: false, feedback: "Incorrect. Room temperature cooling is too slow and keeps food in the danger zone too long." },
            { text: "Put it directly in the walk-in cooler", isCorrect: false, feedback: "Incorrect. Large volumes won't cool fast enough in the cooler and may warm surrounding foods." },
            { text: "Divide into shallow pans and use ice bath", isCorrect: true, feedback: "Correct! Shallow pans (2-4 inches) in ice baths cool food quickly and safely." },
            { text: "Cover tightly and refrigerate", isCorrect: false, feedback: "Incorrect. Covering traps heat and slows cooling. Food should be uncovered or loosely covered." }
          ]
        },
        {
          situation: "At 3:00 PM, you check the chili temperature - it's at 80°F. What's your next step?",
          choices: [
            { text: "Continue cooling normally", isCorrect: false, feedback: "Incorrect. It should have reached 70°F by now (2hr mark). This is a violation." },
            { text: "Discard the chili - it failed Stage 1 cooling", isCorrect: true, feedback: "Correct! Food must reach 70°F within 2 hours. At 80°F after 1 hour, it won't make it. Discard to prevent foodborne illness." },
            { text: "Add more ice to speed it up", isCorrect: false, feedback: "Incorrect. It's too late - the food has already been in the danger zone too long." },
            { text: "Reheat it to 165°F and start over", isCorrect: false, feedback: "Incorrect. Once cooling fails, the food cannot be salvaged by reheating." }
          ]
        }
      ]
    }
  },
  {
    id: 'personal-hygiene',
    title: 'Personal Hygiene Protocols',
    description: 'Master handwashing and employee health decisions',
    quiz: {
      title: "Hygiene Essentials Quiz",
      questions: [
        {
          question: "How long should the entire handwashing process take?",
          options: ["10 seconds", "20 seconds", "30 seconds", "60 seconds"],
          correct: 1,
          explanation: "The complete handwashing process should take about 20 seconds with 10-15 seconds of scrubbing."
        },
        {
          question: "An employee with jaundice must be:",
          options: ["Restricted", "Excluded", "Monitored", "Allowed to work"],
          correct: 1,
          explanation: "Jaundice indicates Hepatitis A and requires immediate exclusion from work."
        },
        {
          question: "Which jewelry is permitted in food prep areas?",
          options: ["Watch", "Plain wedding band", "Bracelet", "Earrings"],
          correct: 1,
          explanation: "Only a plain wedding band is allowed. All other jewelry must be removed."
        },
        {
          question: "Gloves must be changed when:",
          options: ["Every hour", "When torn or contaminated", "End of shift", "Every 4 hours"],
          correct: 1,
          explanation: "Gloves must be changed when torn, contaminated, or switching tasks."
        }
      ]
    },
    hazards: {
      scenario: "During a health inspection, these hygiene issues are found. Categorize each hazard.",
      hazards: [
        { id: 'h1', name: 'Norovirus from unwashed hands', correctZone: 'biological', explanation: 'Pathogens from poor hygiene are biological' },
        { id: 'h2', name: 'False fingernail in food', correctZone: 'physical', explanation: 'Foreign objects like nails are physical hazards' },
        { id: 'h3', name: 'Hand sanitizer in drinking water', correctZone: 'chemical', explanation: 'Chemical products in food/drink are chemical hazards' },
        { id: 'h4', name: 'Hepatitis A from infected worker', correctZone: 'biological', explanation: 'Viruses are biological hazards' },
        { id: 'h5', name: 'Bandage falling into soup', correctZone: 'physical', explanation: 'Bandages are physical contaminants' },
        { id: 'h6', name: 'Nail polish chips in salad', correctZone: 'physical', explanation: 'Cosmetic debris is a physical hazard' }
      ]
    },
    scenario: {
      title: "Employee Health Decision",
      steps: [
        {
          situation: "An employee arrives for their shift with a sore throat and fever of 101°F. They work at a regular restaurant (not serving highly susceptible populations).",
          choices: [
            { text: "Exclude them from work entirely", isCorrect: false, feedback: "Not quite. In general operations, sore throat with fever requires restriction, not exclusion." },
            { text: "Restrict them from food handling duties", isCorrect: true, feedback: "Correct! In regular operations, sore throat with fever requires restriction from working with exposed food." },
            { text: "Let them work with extra handwashing", isCorrect: false, feedback: "Incorrect. Sore throat with fever requires restriction from food duties." },
            { text: "Send them to work in dish room only", isCorrect: false, feedback: "Incorrect. Dish room still involves food-contact surfaces. They should be restricted." }
          ]
        },
        {
          situation: "Two days later, the same employee is diagnosed with Strep throat. What action do you take now?",
          choices: [
            { text: "Continue restriction as before", isCorrect: false, feedback: "Incorrect. Strep is not a Big 6 pathogen, but if serving HSP, exclusion may be required." },
            { text: "Require medical clearance before returning", isCorrect: true, feedback: "Correct! They need written medical release stating they're no longer infectious before returning to work." },
            { text: "Let them return immediately with gloves", isCorrect: false, feedback: "Incorrect. Medical clearance is required before returning." },
            { text: "No action needed - Strep is not foodborne", isCorrect: false, feedback: "Incorrect. While not a Big 6, medical clearance is still needed to ensure they're not infectious." }
          ]
        }
      ]
    }
  },
  {
    id: 'cross-contamination',
    title: 'Cross-Contamination Prevention',
    description: 'Learn to identify and prevent contamination',
    quiz: {
      title: "Cross-Contamination Quiz",
      questions: [
        {
          question: "Where should raw poultry be stored in the fridge?",
          options: ["Top shelf", "Second shelf", "Third shelf", "Bottom shelf"],
          correct: 3,
          explanation: "Raw poultry goes on the bottom shelf because it requires the highest cooking temperature."
        },
        {
          question: "When should cutting boards be cleaned and sanitized?",
          options: ["End of shift", "Between different raw meats", "Every 2 hours", "When visibly dirty"],
          correct: 1,
          explanation: "Boards must be cleaned and sanitized between different raw animal foods to prevent cross-contamination."
        },
        {
          question: "What should you do if allergen cross-contact occurs?",
          options: ["Pick off the allergen", "Serve with warning", "Discard and remake", "Charge less"],
          correct: 2,
          explanation: "When allergen cross-contact occurs, food must be discarded and remade. Never pick off allergens."
        }
      ]
    },
    hazards: {
      scenario: "You're reviewing prep procedures. Identify the type of each contamination risk.",
      hazards: [
        { id: 'c1', name: 'Raw chicken juice drips on salad', correctZone: 'biological', explanation: 'Pathogen transfer is biological contamination' },
        { id: 'c2', name: 'Using same knife for raw and cooked', correctZone: 'biological', explanation: 'Cross-contamination of bacteria' },
        { id: 'c3', name: 'Cleaner spray near food prep', correctZone: 'chemical', explanation: 'Chemical contamination risk' },
        { id: 'c4', name: 'Peanut residue on allergen-free food', correctZone: 'biological', explanation: 'Allergen cross-contact (treated as biological)' },
        { id: 'c5', name: 'Staple in food packaging', correctZone: 'physical', explanation: 'Foreign object contamination' },
        { id: 'c6', name: 'Dirt from unwashed produce', correctZone: 'biological', explanation: 'Soil can carry pathogens' }
      ]
    },
    scenario: {
      title: "Prep Station Crisis",
      steps: [
        {
          situation: "You see a cook use the same cutting board for raw chicken, then immediately start chopping lettuce for salads without cleaning the board.",
          choices: [
            { text: "Stop them immediately and discard the lettuce", isCorrect: true, feedback: "Correct! Stop the process, discard contaminated food, and retrain the employee on cross-contamination prevention." },
            { text: "Let them finish but note it for later training", isCorrect: false, feedback: "Incorrect. Immediate action is required to prevent foodborne illness. The lettuce is already contaminated." },
            { text: "Tell them to rinse the board next time", isCorrect: false, feedback: "Incorrect. Boards must be washed, rinsed, AND sanitized between raw and ready-to-eat foods - not just rinsed." },
            { text: "Have them wash the lettuce thoroughly", isCorrect: false, feedback: "Incorrect. Washing won't remove all pathogens from ready-to-eat food. It must be discarded." }
          ]
        },
        {
          situation: "What's the correct procedure the cook should have followed?",
          choices: [
            { text: "Rinse the board with water between uses", isCorrect: false, feedback: "Incorrect. Rinsing alone doesn't eliminate pathogens." },
            { text: "Wash, rinse, and sanitize the board between uses", isCorrect: true, feedback: "Correct! The proper procedure is: wash with detergent, rinse, sanitize, and air dry before using for ready-to-eat foods." },
            { text: "Use the same board but wipe it with a towel", isCorrect: false, feedback: "Incorrect. Wiping spreads contamination. Full wash-rinse-sanitize is required." },
            { text: "Use separate color-coded boards for raw and ready-to-eat", isCorrect: true, feedback: "Also correct! Using dedicated boards for raw vs. ready-to-eat foods is the best prevention strategy." }
          ]
        }
      ]
    }
  }
];

export default function InteractiveLab() {
  const [selectedModule, setSelectedModule] = useState(null);

  if (selectedModule) {
    const module = interactiveModules.find(m => m.id === selectedModule);
    
    return (
      <div className="min-h-screen bg-sky-100">
        <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Button
              onClick={() => setSelectedModule(null)}
              variant="outline"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-4"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Modules
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">{module.title}</h1>
                <p className="text-sm text-slate-500">{module.description}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-8">
          <InteractiveLearning 
            customQuiz={module.quiz}
            customHazards={module.hazards}
            customScenario={module.scenario}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Interactive Learning Lab</h1>
              <p className="text-sm text-slate-500">Hands-on practice with real-world scenarios</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-8 text-white mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-amber-400 border-2 border-black flex items-center justify-center">
              <Zap className="w-8 h-8 text-black" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">Practice Makes Perfect</h2>
              <p className="text-purple-200">
                Interactive exercises to reinforce your learning
              </p>
            </div>
          </div>
          <p className="text-white/90 text-sm">
            Each module includes mini-quizzes, drag-and-drop hazard identification, and scenario-based decision simulations. 
            Master real-world food safety challenges through hands-on practice.
          </p>
        </motion.div>

        {/* Module Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {interactiveModules.map((module, idx) => {
            const colors = [
              { bg: 'from-orange-400 to-red-500', button: 'bg-orange-400 hover:bg-orange-500' },
              { bg: 'from-sky-400 to-blue-500', button: 'bg-sky-400 hover:bg-sky-500' },
              { bg: 'from-green-400 to-emerald-500', button: 'bg-green-400 hover:bg-green-500' }
            ];
            const color = colors[idx % colors.length];

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <div className={`bg-gradient-to-r ${color.bg} p-6 border-b-4 border-black text-center`}>
                  <div className="w-16 h-16 bg-white border-2 border-black mx-auto mb-3 flex items-center justify-center">
                    <Target className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{module.title}</h3>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-600 mb-6">{module.description}</p>
                  
                  <div className="space-y-2 mb-6 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <div className="w-5 h-5 bg-sky-400 border border-black flex items-center justify-center">
                        <Brain className="w-3 h-3" />
                      </div>
                      <span>{module.quiz.questions.length} Quiz Questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <div className="w-5 h-5 bg-amber-400 border border-black flex items-center justify-center">
                        <AlertTriangle className="w-3 h-3" />
                      </div>
                      <span>{module.hazards.hazards.length} Hazard Scenarios</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <div className="w-5 h-5 bg-green-400 border border-black flex items-center justify-center">
                        <Target className="w-3 h-3" />
                      </div>
                      <span>{module.scenario.steps.length} Decision Points</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => setSelectedModule(module.id)}
                    className={`w-full ${color.button} text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold`}
                  >
                    Start Module
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-white border-4 border-black p-6"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4">Why Interactive Learning Works</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-slate-800 text-sm">Active Engagement</p>
                <p className="text-xs text-slate-600">Hands-on practice beats passive reading</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-[#2E0854] flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-slate-800 text-sm">Immediate Feedback</p>
                <p className="text-xs text-slate-600">Learn from mistakes in real-time</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-slate-800 text-sm">Real-World Application</p>
                <p className="text-xs text-slate-600">Practice actual manager decisions</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}