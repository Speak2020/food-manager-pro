import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Droplets, CheckCircle, Circle, 
  Thermometer, Beaker, RotateCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const WASHING_STEPS = [
  {
    id: 1,
    title: 'Scrape',
    description: 'Remove all food debris and pre-rinse items',
    icon: Circle,
    details: 'Scrape off large food particles into trash. Pre-rinse if needed.',
    color: 'bg-gray-400'
  },
  {
    id: 2,
    title: 'Wash',
    description: 'Use hot water (minimum 110°F) with detergent',
    icon: Droplets,
    details: 'Water must be at least 110°F. Use appropriate detergent and scrub thoroughly.',
    color: 'bg-blue-400'
  },
  {
    id: 3,
    title: 'Rinse',
    description: 'Rinse in clean, warm water',
    icon: Droplets,
    details: 'Remove all soap and detergent with clean water.',
    color: 'bg-cyan-400'
  },
  {
    id: 4,
    title: 'Sanitize',
    description: 'Immerse in chemical sanitizer (check with test kit)',
    icon: Beaker,
    details: 'Use test strips to verify correct concentration. Follow contact time requirements.',
    color: 'bg-green-400'
  },
  {
    id: 5,
    title: 'Air-Dry',
    description: 'Allow items to air dry completely',
    icon: Circle,
    details: 'Never towel dry! Place items upside down on drying rack.',
    color: 'bg-purple-400'
  }
];

const SANITIZERS = [
  {
    name: 'Chlorine',
    concentration: '50-99 ppm',
    waterTemp: 'At least 75°F',
    contactTime: '7 seconds',
    notes: 'Most common sanitizer. Test with chlorine test strips.'
  },
  {
    name: 'Iodine',
    concentration: '12.5-25 ppm',
    waterTemp: 'At least 68°F',
    contactTime: '30 seconds',
    notes: 'Water should be light amber color. Do not use on food-contact surfaces above 120°F.'
  },
  {
    name: 'Quaternary Ammonium (Quats)',
    concentration: '200-400 ppm',
    waterTemp: 'At least 75°F',
    contactTime: '30 seconds',
    notes: 'Follow manufacturer instructions. Test with quat test strips.'
  }
];

export default function SanitationStation() {
  const [completedSteps, setCompletedSteps] = useState([]);

  const toggleStep = (stepId) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const resetChecklist = () => {
    setCompletedSteps([]);
  };

  const isAllComplete = completedSteps.length === WASHING_STEPS.length;

  return (
    <div className="min-h-screen bg-sky-100 dark:bg-slate-900 relative">
      {/* Kitchen Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/a21cc14d2_IMG_0918.jpg"
          alt="Training Kitchen"
          className="w-full h-full object-cover"
        />
      </div>
      
      <header className="bg-white dark:bg-slate-800 border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Sanitation Station</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">3-Compartment Sink Guide</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        {/* Progress Banner */}
        <div className="mb-6 bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold dark:text-slate-100">Dishwashing Progress</h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Complete all 5 steps for proper sanitation</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#5B21B6]">{completedSteps.length}/5</div>
              <div className="text-sm text-slate-600">Steps Done</div>
            </div>
          </div>
          
          <div className="flex gap-2">
            {WASHING_STEPS.map(step => (
              <div 
                key={step.id}
                className={`h-3 flex-1 border-2 border-black ${
                  completedSteps.includes(step.id) ? 'bg-[#5B21B6]' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          
          {isAllComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-green-100 border-2 border-green-500 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <span className="font-bold text-green-800">All steps complete! Items are properly sanitized.</span>
              </div>
              <Button
                onClick={resetChecklist}
                className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                size="sm"
              >
                <RotateCw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </motion.div>
          )}
        </div>

        {/* Interactive Checklist */}
        <div className="mb-8 space-y-4">
          <h2 className="text-xl font-bold mb-4">5-Step Warewashing Process</h2>
          
          {WASHING_STEPS.map((step, index) => {
            const StepIcon = step.icon;
            const isCompleted = completedSteps.includes(step.id);

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] cursor-pointer hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  isCompleted ? 'bg-green-100 dark:bg-green-900/40' : 'bg-white dark:bg-slate-800'
                }`}
                onClick={() => toggleStep(step.id)}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 ${step.color} border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex-shrink-0`}>
                      <span className="text-2xl font-bold text-white">{step.id}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold dark:text-slate-100 mb-1">{step.title}</h3>
                          <p className="text-slate-600 dark:text-slate-300">{step.description}</p>
                        </div>
                        
                        <div className={`w-8 h-8 border-2 border-black flex items-center justify-center ${
                          isCompleted ? 'bg-green-500' : 'bg-white'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-white" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-3 p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
                        <p className="text-sm text-slate-700 dark:text-slate-200">{step.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sanitizer Reference Table */}
        <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3 mb-6">
            <Beaker className="w-6 h-6 text-[#5B21B6]" />
            <h2 className="text-xl font-bold dark:text-slate-100">Chemical Sanitizer Reference</h2>
          </div>

          <div className="space-y-4">
            {SANITIZERS.map((sanitizer, index) => (
              <motion.div
                key={sanitizer.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-4 border-black p-5 bg-sky-50 dark:bg-slate-700"
              >
                <h3 className="text-lg font-bold mb-3 dark:text-slate-100">{sanitizer.name}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div className="p-3 bg-white dark:bg-slate-600 border-2 border-black">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Concentration</p>
                    <p className="font-bold text-[#5B21B6] dark:text-purple-400">{sanitizer.concentration}</p>
                  </div>
                  
                  <div className="p-3 bg-white dark:bg-slate-600 border-2 border-black">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Water Temperature</p>
                    <p className="font-bold text-[#5B21B6] dark:text-purple-400">{sanitizer.waterTemp}</p>
                  </div>
                  
                  <div className="p-3 bg-white dark:bg-slate-600 border-2 border-black">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Contact Time</p>
                    <p className="font-bold text-[#5B21B6] dark:text-purple-400">{sanitizer.contactTime}</p>
                  </div>
                </div>
                
                <div className="bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-300 dark:border-amber-700 p-3">
                  <p className="text-sm text-amber-900 dark:text-amber-200">
                    <strong>Note:</strong> {sanitizer.notes}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Critical Reminders */}
        <div className="mt-8 bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-4 dark:text-slate-100">⚠️ Critical Reminders</h3>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <span><strong>Always test sanitizer concentration</strong> with test strips before each use</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <span><strong>Change water</strong> when visibly dirty or when sanitizer concentration drops</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <span><strong>Never mix sanitizers</strong> - this can create dangerous fumes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <span><strong>Air-dry only</strong> - towel drying can recontaminate clean items</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#5B21B6]">•</span>
              <span><strong>Hot water sanitizing alternative:</strong> 171°F for 30 seconds</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}