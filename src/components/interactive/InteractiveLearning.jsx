import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MiniQuiz from './MiniQuiz';
import HazardIdentification from './HazardIdentification';
import ScenarioSimulation from './ScenarioSimulation';

// Sample data - can be customized per lesson
const sampleQuiz = {
  title: "Quick Knowledge Check",
  questions: [
    {
      question: "What is the Temperature Danger Zone?",
      options: ["32°F - 100°F", "41°F - 135°F", "50°F - 150°F", "40°F - 140°F"],
      correct: 1,
      explanation: "The Danger Zone is 41°F to 135°F where bacteria multiply most rapidly."
    },
    {
      question: "How long can ready-to-eat TCS food be stored at 41°F?",
      options: ["3 days", "5 days", "7 days", "10 days"],
      correct: 2,
      explanation: "The 7-day rule allows storage for maximum 7 days at 41°F or lower."
    },
    {
      question: "What temperature must poultry reach when cooking?",
      options: ["145°F", "155°F", "165°F", "175°F"],
      correct: 2,
      explanation: "Poultry must reach 165°F for at least 1 second."
    }
  ]
};

const hazardScenario = {
  scenario: "You're inspecting the kitchen and find these issues. Categorize each hazard correctly.",
  hazards: [
    { id: 'h1', name: 'E. coli from undercooked beef', correctZone: 'biological', explanation: 'Pathogens are biological hazards' },
    { id: 'h2', name: 'Glass shards in salad', correctZone: 'physical', explanation: 'Foreign objects are physical hazards' },
    { id: 'h3', name: 'Sanitizer residue on plates', correctZone: 'chemical', explanation: 'Chemical contamination from cleaners' },
    { id: 'h4', name: 'Norovirus from sick employee', correctZone: 'biological', explanation: 'Viruses are biological hazards' },
    { id: 'h5', name: 'Metal shavings from can opener', correctZone: 'physical', explanation: 'Metal fragments are physical hazards' },
    { id: 'h6', name: 'Pesticide spray near food', correctZone: 'chemical', explanation: 'Pesticides are chemical hazards' }
  ]
};

const decisionScenario = {
  title: "Food Handler Health Emergency",
  steps: [
    {
      situation: "A line cook tells you they have been vomiting since last night and feel weak. They need the hours and want to work.",
      choices: [
        { 
          text: "Let them work if they wear gloves and wash hands frequently", 
          isCorrect: false,
          feedback: "Incorrect. Vomiting is a symptom requiring exclusion. Gloves don't prevent contamination if the person is shedding pathogens."
        },
        { 
          text: "Restrict them to non-food tasks like taking out trash", 
          isCorrect: false,
          feedback: "Incorrect. Vomiting requires exclusion from work entirely, not just restriction."
        },
        { 
          text: "Exclude them from work immediately and send them home", 
          isCorrect: true,
          feedback: "Correct! Vomiting is a symptom of the Big 6 pathogens and requires immediate exclusion per FDA Food Code."
        },
        { 
          text: "Let them work but monitor them throughout the shift", 
          isCorrect: false,
          feedback: "Incorrect. Monitoring doesn't prevent pathogen spread. They must be excluded."
        }
      ]
    },
    {
      situation: "The employee asks when they can return to work. What do you tell them?",
      choices: [
        { 
          text: "Come back tomorrow if you feel better", 
          isCorrect: false,
          feedback: "Incorrect. Feeling better isn't enough - they need to meet specific criteria."
        },
        { 
          text: "Return after 24 hours with no symptoms and with written medical clearance", 
          isCorrect: true,
          feedback: "Correct! They must be symptom-free for 24 hours AND have written medical release from a doctor."
        },
        { 
          text: "Return after the vomiting stops", 
          isCorrect: false,
          feedback: "Incorrect. They need to be symptom-free for a full 24 hours, not just when symptoms stop."
        },
        { 
          text: "Wait one week before returning", 
          isCorrect: false,
          feedback: "Incorrect. The requirement is 24 hours symptom-free with medical clearance, not a fixed week."
        }
      ]
    }
  ]
};

export default function InteractiveLearning({ customQuiz, customHazards, customScenario }) {
  const [activeTab, setActiveTab] = useState('quiz');

  return (
    <div className="bg-sky-50 border-4 border-black p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">Interactive Learning</h3>
          <p className="text-xs text-slate-600">Practice what you've learned</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white border-2 border-black">
          <TabsTrigger 
            value="quiz" 
            className="data-[state=active]:bg-sky-400 data-[state=active]:text-black font-bold border-r-2 border-black"
          >
            <Brain className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Mini Quiz</span>
            <span className="sm:hidden">Quiz</span>
          </TabsTrigger>
          <TabsTrigger 
            value="hazards" 
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-black font-bold border-r-2 border-black"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Hazards</span>
            <span className="sm:hidden">ID</span>
          </TabsTrigger>
          <TabsTrigger 
            value="scenario" 
            className="data-[state=active]:bg-green-400 data-[state=active]:text-black font-bold"
          >
            <Target className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Scenario</span>
            <span className="sm:hidden">Sim</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="quiz" className="mt-4">
          <MiniQuiz 
            questions={customQuiz?.questions || sampleQuiz.questions}
            title={customQuiz?.title || sampleQuiz.title}
          />
        </TabsContent>

        <TabsContent value="hazards" className="mt-4">
          <HazardIdentification 
            scenario={customHazards?.scenario || hazardScenario.scenario}
            hazards={customHazards?.hazards || hazardScenario.hazards}
          />
        </TabsContent>

        <TabsContent value="scenario" className="mt-4">
          <ScenarioSimulation 
            scenario={customScenario || decisionScenario}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}