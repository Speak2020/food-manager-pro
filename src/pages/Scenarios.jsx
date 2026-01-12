import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ChefHat, ThermometerSun, Refrigerator, 
  Flame, CheckCircle, XCircle, AlertTriangle, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const scenarios = [
  {
    id: 1,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Ground Beef Burgers',
    situation: 'You\'re cooking ground beef burgers for lunch service. The kitchen is busy and you need to get these out quickly.',
    question: 'What internal temperature must the burgers reach?',
    options: [
      { text: '145°F for 15 seconds', correct: false, explanation: 'This is for whole cuts of beef, not ground meat.' },
      { text: '155°F for 17 seconds', correct: true, explanation: 'Correct! Ground meat must reach 155°F for 17 seconds to kill E. coli and other pathogens.' },
      { text: '165°F for 1 second', correct: false, explanation: 'This is for poultry, not ground beef.' },
      { text: '135°F is fine if served immediately', correct: false, explanation: 'This is dangerously low for ground meat.' }
    ]
  },
  {
    id: 2,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Walk-In Cooler Organization',
    situation: 'You just received a delivery of raw chicken, cooked ham, raw salmon, and fresh lettuce. They all need to be stored in the walk-in cooler.',
    question: 'What is the correct storage order from top to bottom?',
    options: [
      { text: 'Chicken → Ham → Salmon → Lettuce', correct: false, explanation: 'Raw chicken should never be above ready-to-eat foods.' },
      { text: 'Lettuce → Ham → Salmon → Chicken', correct: true, explanation: 'Correct! Ready-to-eat foods on top, then foods by cooking temperature (145°F, 145°F, 165°F). Highest cooking temp goes lowest.' },
      { text: 'Ham → Lettuce → Chicken → Salmon', correct: false, explanation: 'Raw chicken above salmon violates cross-contamination prevention.' },
      { text: 'All can be stored on the same shelf if covered', correct: false, explanation: 'Never store raw meats with ready-to-eat foods on the same shelf.' }
    ]
  },
  {
    id: 3,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Leftover Chicken Soup',
    situation: 'A customer orders chicken soup that was prepared yesterday and stored at 41°F. You need to reheat it for service.',
    question: 'What temperature must the soup reach, and how quickly?',
    options: [
      { text: '135°F within 1 hour', correct: false, explanation: 'This is hot holding temperature, not reheating requirement.' },
      { text: '155°F within 2 hours', correct: false, explanation: 'This is cooking temperature for ground meat, not reheating.' },
      { text: '165°F within 2 hours', correct: true, explanation: 'Correct! All reheated foods must reach 165°F within 2 hours to ensure food safety.' },
      { text: '145°F, any time is fine', correct: false, explanation: 'Temperature is too low and timeframe is critical.' }
    ]
  },
  {
    id: 4,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Stuffed Pork Chops',
    situation: 'You\'re preparing stuffed pork chops with a breadcrumb and vegetable stuffing for a special dinner service.',
    question: 'What internal temperature must the stuffed pork chops reach?',
    options: [
      { text: '145°F for 15 seconds', correct: false, explanation: 'Stuffed foods require higher temperature due to contamination risk.' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, but stuffed foods need higher temp.' },
      { text: '165°F for 1 second', correct: true, explanation: 'Correct! All stuffed foods, including stuffed meat, must reach 165°F because stuffing can introduce pathogens into the center.' },
      { text: '135°F if pork is pre-cooked', correct: false, explanation: 'Stuffed items always require 165°F regardless of pre-cooking.' }
    ]
  },
  {
    id: 5,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'TCS Food Labeling',
    situation: 'You prepared a large batch of potato salad at 10 AM on Monday. It\'s been stored properly at 41°F.',
    question: 'When must the potato salad be discarded?',
    options: [
      { text: 'Thursday at 10 AM', correct: false, explanation: 'This is only 3 days - you have more time.' },
      { text: 'Sunday at 11:59 PM', correct: false, explanation: 'Close, but the 7-day count includes the prep day.' },
      { text: 'Monday at 10 AM (next week)', correct: true, explanation: 'Correct! Ready-to-eat TCS food can be stored for 7 days at 41°F. Day 1 is Monday when prepared, so it must be discarded by the following Monday.' },
      { text: 'Tuesday at 10 AM (next week)', correct: false, explanation: 'This exceeds the 7-day limit. Day 1 is the prep day.' }
    ]
  },
  {
    id: 6,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Mashed Potatoes from Catering',
    situation: 'Leftover mashed potatoes from a catering event were properly cooled and stored at 41°F. You want to serve them at today\'s lunch buffet.',
    question: 'How should you reheat them for the steam table?',
    options: [
      { text: 'Place directly in steam table and let it heat up', correct: false, explanation: 'Steam tables are for holding, NOT reheating. You must use rapid reheating methods.' },
      { text: 'Microwave to 165°F within 2 hours, then transfer to steam table', correct: true, explanation: 'Correct! Use rapid reheating (microwave, oven, stove) to reach 165°F within 2 hours, then transfer to steam table to hold at 135°F+.' },
      { text: 'Heat to 135°F in steam table over 4 hours', correct: false, explanation: 'Too slow and wrong temperature. Must reach 165°F within 2 hours using rapid method.' },
      { text: 'Reheat to 155°F on stovetop', correct: false, explanation: 'Temperature is too low - all reheated food must reach 165°F.' }
    ]
  },
  {
    id: 7,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Salmon Fillets',
    situation: 'You\'re preparing fresh salmon fillets for dinner service. A customer asks for theirs "medium-rare" (slightly pink in center).',
    question: 'What is the minimum safe internal temperature for the salmon?',
    options: [
      { text: '120°F if customer requests', correct: false, explanation: 'You cannot serve undercooked TCS food regardless of customer request in most jurisdictions.' },
      { text: '135°F for hot holding', correct: false, explanation: 'This is hot holding temperature, not cooking temperature.' },
      { text: '145°F for 15 seconds', correct: true, explanation: 'Correct! All seafood must reach 145°F for 15 seconds. If customer wants undercooked, they must sign a waiver (if allowed by local regulations).' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, which is higher than needed for whole fish.' }
    ]
  },
  {
    id: 8,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Hot Food Cooling',
    situation: 'At 3 PM, you made a large pot of chili (starting temp 180°F). It needs to be cooled for storage.',
    question: 'What are the cooling requirements?',
    options: [
      { text: 'Cool to 41°F within 4 hours total', correct: false, explanation: 'You have 6 hours total using the two-stage cooling method.' },
      { text: '180°F to 70°F in 2 hours, then 70°F to 41°F in 4 more hours', correct: true, explanation: 'Correct! Two-stage cooling: 135°F to 70°F in 2 hours (or faster from higher temps), then 70°F to 41°F within 4 additional hours.' },
      { text: 'Let cool at room temp overnight, then refrigerate', correct: false, explanation: 'Dangerously wrong - extended time in danger zone breeds bacteria.' },
      { text: 'Place directly in walk-in and cool within 6 hours', correct: false, explanation: 'Missing the critical first stage requirement (must reach 70°F within 2 hours).' }
    ]
  },
  {
    id: 9,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Fried Chicken Reheating',
    situation: 'Fried chicken from yesterday\'s service (properly stored at 41°F) needs to be reheated for a customer order.',
    question: 'What is the correct reheating procedure?',
    options: [
      { text: 'Reheat in oven to 145°F', correct: false, explanation: 'Temperature is too low for reheating.' },
      { text: 'Reheat to 165°F within 2 hours', correct: true, explanation: 'Correct! Previously cooked foods must be reheated to 165°F within 2 hours using rapid heating methods (oven, fryer, microwave).' },
      { text: 'Reheat to 135°F for immediate service', correct: false, explanation: '135°F is only for hot holding, not reheating. Must reach 165°F.' },
      { text: 'Serve cold - fried chicken is safe at any temp', correct: false, explanation: 'If serving hot, must reheat to 165°F. Cannot partially reheat and serve.' }
    ]
  },
  {
    id: 10,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Eggs for Breakfast Buffet',
    situation: 'You\'re preparing scrambled eggs for a breakfast buffet at a senior living facility (highly susceptible population).',
    question: 'What internal temperature must the eggs reach?',
    options: [
      { text: '145°F if served immediately', correct: false, explanation: 'For HSP facilities, eggs must reach higher temperature.' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, not eggs.' },
      { text: '165°F for 1 second', correct: true, explanation: 'Correct! For highly susceptible populations (HSP) like seniors, children, or immunocompromised, eggs must reach 165°F.' },
      { text: '135°F is fine for buffet service', correct: false, explanation: 'This is hot holding temp, not cooking temp, and too low for HSP.' }
    ]
  },
  {
    id: 11,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Raw Ground Beef Storage',
    situation: 'You receive a delivery of fresh ground beef at 9 AM. The thermometer reads 38°F. Other items need to go in the cooler too.',
    question: 'Where should the ground beef be stored?',
    options: [
      { text: 'Top shelf - it arrived first', correct: false, explanation: 'Raw ground beef should never be on top shelf.' },
      { text: 'Second shelf - below ready-to-eat, above poultry', correct: false, explanation: 'Ground meat (155°F) should be below whole cuts (145°F) but above poultry (165°F).' },
      { text: 'Fourth shelf - below whole cuts, above poultry', correct: true, explanation: 'Correct! Storage order by cooking temp: ready-to-eat (top), seafood (145°F), whole cuts (145°F), ground meat (155°F), poultry (165°F - bottom).' },
      { text: 'Anywhere is fine if in sealed container', correct: false, explanation: 'Storage order must be followed even with sealed containers to prevent drips.' }
    ]
  },
  {
    id: 12,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Microwave Reheating for Retail',
    situation: 'A customer is purchasing a refrigerated pre-made meal from your retail case to heat in your microwave.',
    question: 'What instructions must you provide?',
    options: [
      { text: 'Heat until steaming hot (about 2 minutes)', correct: false, explanation: 'Not specific enough - must reach exact temperature.' },
      { text: 'Heat to 165°F, let stand covered 2 minutes, rotate/stir', correct: true, explanation: 'Correct! Microwave reheating requires 165°F, standing time covered, and rotating or stirring for even heating to eliminate cold spots.' },
      { text: 'Heat to 145°F and serve immediately', correct: false, explanation: 'Temperature too low and missing critical microwave safety steps.' },
      { text: 'Heat on high for 3 minutes without checking temp', correct: false, explanation: 'Must verify 165°F with thermometer and follow proper microwave procedures.' }
    ]
  }
];

export default function Scenarios() {
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const categoryColors = {
    Cooking: 'from-orange-400 to-red-500',
    Storing: 'from-blue-400 to-cyan-500',
    Reheating: 'from-red-500 to-pink-500'
  };

  const handleStartScenario = (scenario) => {
    setCurrentScenario(scenario);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswerSelect = (optionIndex) => {
    if (showExplanation) return;
    
    setSelectedAnswer(optionIndex);
    setShowExplanation(true);
    
    const isCorrect = currentScenario.options[optionIndex].correct;
    if (!completedScenarios.includes(currentScenario.id)) {
      setCompletedScenarios([...completedScenarios, currentScenario.id]);
      setScore({
        correct: score.correct + (isCorrect ? 1 : 0),
        total: score.total + 1
      });
    }
  };

  const handleNext = () => {
    const currentIndex = scenarios.findIndex(s => s.id === currentScenario.id);
    const nextScenario = scenarios[currentIndex + 1];
    if (nextScenario) {
      handleStartScenario(nextScenario);
    } else {
      setCurrentScenario(null);
    }
  };

  if (currentScenario) {
    const Icon = currentScenario.icon;
    const isCorrect = selectedAnswer !== null && currentScenario.options[selectedAnswer].correct;

    return (
      <div className="min-h-screen bg-sky-100">
        <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button
              onClick={() => setCurrentScenario(null)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Scenarios
            </button>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${categoryColors[currentScenario.category]} border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{currentScenario.category} Scenario</p>
                  <h1 className="text-xl font-bold text-slate-800">{currentScenario.title}</h1>
                </div>
              </div>
              {score.total > 0 && (
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#5B21B6]">
                    {Math.round((score.correct / score.total) * 100)}%
                  </p>
                  <p className="text-xs text-slate-500">{score.correct}/{score.total} correct</p>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6"
          >
            <div className="mb-6">
              <div className="inline-block bg-sky-100 border-2 border-black px-3 py-1 mb-4">
                <p className="text-sm font-bold text-slate-800">THE SITUATION</p>
              </div>
              <p className="text-lg text-slate-700 mb-6">{currentScenario.situation}</p>
              
              <div className="inline-block bg-purple-100 border-2 border-black px-3 py-1 mb-4">
                <p className="text-sm font-bold text-slate-800">YOUR DECISION</p>
              </div>
              <p className="text-xl font-bold text-slate-800">{currentScenario.question}</p>
            </div>

            <div className="space-y-3">
              {currentScenario.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 border-4 border-black transition-all ${
                    selectedAnswer === index
                      ? option.correct
                        ? 'bg-green-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-red-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : showExplanation && option.correct
                      ? 'bg-green-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-sky-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-sky-400 border-2 border-black flex items-center justify-center flex-shrink-0">
                      {showExplanation ? (
                        option.correct ? (
                          <CheckCircle className="w-5 h-5 text-green-700" />
                        ) : selectedAnswer === index ? (
                          <XCircle className="w-5 h-5 text-red-700" />
                        ) : (
                          <span className="font-bold text-black">{String.fromCharCode(65 + index)}</span>
                        )
                      ) : (
                        <span className="font-bold text-black">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 mb-2">{option.text}</p>
                      {showExplanation && (selectedAnswer === index || option.correct) && (
                        <p className="text-sm text-slate-600 mt-2 pt-2 border-t-2 border-slate-300">
                          {option.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 ${
                isCorrect ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {isCorrect ? (
                  <>
                    <CheckCircle className="w-8 h-8 text-green-700" />
                    <h3 className="text-2xl font-bold text-green-800">Correct!</h3>
                  </>
                ) : (
                  <>
                    <XCircle className="w-8 h-8 text-red-700" />
                    <h3 className="text-2xl font-bold text-red-800">Incorrect</h3>
                  </>
                )}
              </div>
              <p className="text-slate-700 mb-4">
                {isCorrect 
                  ? "Great job! You made the right food safety decision."
                  : "This decision would put food safety at risk. Review the correct answer above."}
              </p>
              <Button
                onClick={handleNext}
                className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                {scenarios.findIndex(s => s.id === currentScenario.id) < scenarios.length - 1 ? (
                  <>
                    Next Scenario
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  'Back to Overview'
                )}
              </Button>
            </motion.div>
          )}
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
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Food Safety Scenarios</h1>
              <p className="text-sm text-slate-500">Real-world cooking, storing, and reheating compliance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {score.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Your Progress</h2>
                <p className="text-slate-600">
                  {completedScenarios.length} of {scenarios.length} scenarios completed
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-[#5B21B6] mb-1">
                  {Math.round((score.correct / score.total) * 100)}%
                </p>
                <p className="text-sm text-slate-600">{score.correct} correct out of {score.total}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenarios.map((scenario, index) => {
            const Icon = scenario.icon;
            const isCompleted = completedScenarios.includes(scenario.id);
            
            return (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => handleStartScenario(scenario)}
                  className="w-full text-left bg-white border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] overflow-hidden group"
                >
                  <div className={`bg-gradient-to-br ${categoryColors[scenario.category]} p-4 border-b-4 border-black`}>
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="w-8 h-8 text-white" />
                      {isCompleted && (
                        <CheckCircle className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <p className="text-white text-sm font-bold">{scenario.category}</p>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-slate-800 mb-2">{scenario.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{scenario.situation}</p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 bg-amber-50 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Why Practice Scenarios?</h3>
              <p className="text-sm text-slate-600">
                The ServSafe exam tests your ability to make real-world decisions. These scenarios mirror actual situations you'll face in a kitchen, helping you understand not just the rules, but when and how to apply them correctly.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}