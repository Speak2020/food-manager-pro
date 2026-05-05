import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, UserX, AlertTriangle, ShieldAlert, 
  Thermometer, Activity, XCircle, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MobileAwareSelect } from '@/components/ui/mobile-select';

const SYMPTOMS = [
  { id: 'vomiting', label: 'Vomiting', action: 'EXCLUDE', icon: XCircle },
  { id: 'diarrhea', label: 'Diarrhea', action: 'EXCLUDE', icon: XCircle },
  { id: 'jaundice', label: 'Jaundice (yellowing of skin/eyes)', action: 'EXCLUDE_REPORT', icon: ShieldAlert },
  { id: 'sore_throat_fever', label: 'Sore throat with fever', action: 'RESTRICT', icon: Thermometer },
  { id: 'infected_wound', label: 'Infected wound or boil', action: 'RESTRICT', icon: AlertTriangle },
  { id: 'sneezing_coughing', label: 'Persistent sneezing/coughing/runny nose', action: 'RESTRICT', icon: Activity }
];

const DECISIONS = {
  EXCLUDE: {
    title: 'EXCLUDE FROM WORK',
    color: 'bg-red-500',
    icon: XCircle,
    message: 'This employee must be EXCLUDED from the food establishment entirely.',
    actions: [
      'Employee must leave the premises immediately',
      'Cannot return to work until symptom-free for 24 hours',
      'May require medical clearance before returning',
      'Document the exclusion in your records'
    ]
  },
  EXCLUDE_REPORT: {
    title: 'EXCLUDE & REPORT',
    color: 'bg-red-600',
    icon: ShieldAlert,
    message: 'This employee must be EXCLUDED and the case REPORTED to the regulatory authority.',
    actions: [
      'Employee must leave the premises immediately',
      'Contact your local health department',
      'This is a reportable condition (possible Hepatitis A)',
      'Employee needs medical evaluation',
      'Cannot return without health department clearance',
      'Document everything and maintain confidentiality'
    ]
  },
  RESTRICT: {
    title: 'RESTRICT FROM FOOD',
    color: 'bg-amber-500',
    icon: AlertTriangle,
    message: 'This employee must be RESTRICTED from working with exposed food, utensils, and equipment.',
    actions: [
      'Employee can work in non-food areas only',
      'No contact with food, clean dishes, or utensils',
      'Assign to tasks like taking out trash, sweeping',
      'If wound: must be properly covered and bandaged',
      'Monitor condition - may need to exclude if worsens',
      'Document the restriction in your records'
    ]
  }
};

export default function StaffHealth() {
  const [selectedSymptom, setSelectedSymptom] = useState('');
  const [decision, setDecision] = useState(null);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSymptomSelect = (symptomId) => {
    setSelectedSymptom(symptomId);
    const symptom = SYMPTOMS.find(s => s.id === symptomId);
    if (symptom) {
      setDecision(DECISIONS[symptom.action]);
    }
  };

  const reset = () => {
    setSelectedSymptom('');
    setDecision(null);
  };

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <UserX className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Staff Health Decision Tool</h1>
              <p className="text-sm text-slate-500">Determine if a sick employee can work</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Instructions */}
        <div className="mb-6 p-6 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="font-bold text-lg mb-3">Manager's Quick Reference</h2>
          <p className="text-slate-700 mb-4">
            Select the employee's primary symptom below to get an immediate decision on whether to 
            <strong> EXCLUDE</strong> (send home entirely) or <strong>RESTRICT</strong> (keep away from food).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <div className="p-3 bg-red-50 border-2 border-red-300">
              <p className="font-bold text-red-700">EXCLUDE</p>
              <p className="text-red-600">Cannot work at all</p>
            </div>
            <div className="p-3 bg-amber-50 border-2 border-amber-300">
              <p className="font-bold text-amber-700">RESTRICT</p>
              <p className="text-amber-600">Can work, no food contact</p>
            </div>
            <div className="p-3 bg-green-50 border-2 border-green-300">
              <p className="font-bold text-green-700">DOCUMENT</p>
              <p className="text-green-600">Keep records of all decisions</p>
            </div>
          </div>
        </div>

        {/* Symptom Selector */}
        <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-[#5B21B6]" />
            <h2 className="text-xl font-bold">Employee Symptom</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="font-bold mb-2 block">What symptom does the employee have?</Label>
              {isMobile ? (
                <MobileAwareSelect 
                  value={selectedSymptom} 
                  onValueChange={handleSymptomSelect}
                  placeholder="Select a symptom..."
                >
                  {SYMPTOMS.map(symptom => (
                    <div key={symptom.id} data-value={symptom.id}>
                      {symptom.label}
                    </div>
                  ))}
                </MobileAwareSelect>
              ) : (
                <Select value={selectedSymptom} onValueChange={handleSymptomSelect}>
                  <SelectTrigger className="border-2 border-black">
                    <SelectValue placeholder="Select a symptom..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SYMPTOMS.map(symptom => (
                      <SelectItem key={symptom.id} value={symptom.id}>
                        {symptom.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {selectedSymptom && (
              <Button 
                onClick={reset}
                variant="outline"
                className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                Check Different Symptom
              </Button>
            )}
          </div>
        </div>

        {/* Decision Result */}
        <AnimatePresence>
          {decision && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6"
            >
              <div className={`${decision.color} border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    <decision.icon className="w-8 h-8 text-black" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{decision.title}</h3>
                    <p className="text-white/90">{decision.message}</p>
                  </div>
                </div>

                <div className="bg-white border-4 border-black p-5 mt-4">
                  <h4 className="font-bold text-lg mb-3">Required Actions:</h4>
                  <ul className="space-y-2">
                    {decision.actions.map((action, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-slate-800">{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Additional Info */}
        <div className="mt-8 bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-4">The Big 6 Pathogens</h3>
          <p className="text-slate-700 mb-4">
            Employees must report if they have been diagnosed with any of these highly contagious foodborne illnesses:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">1. Norovirus</p>
              <p className="text-sm text-slate-600">Most common - causes vomiting/diarrhea</p>
            </div>
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">2. Hepatitis A</p>
              <p className="text-sm text-slate-600">Causes jaundice - highly contagious</p>
            </div>
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">3. Salmonella Typhi</p>
              <p className="text-sm text-slate-600">Causes typhoid fever</p>
            </div>
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">4. Shigella spp.</p>
              <p className="text-sm text-slate-600">Causes severe diarrhea</p>
            </div>
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">5. E. coli O157:H7</p>
              <p className="text-sm text-slate-600">Can cause kidney failure</p>
            </div>
            <div className="p-3 border-2 border-black bg-gray-50">
              <p className="font-bold">6. Nontyphoidal Salmonella</p>
              <p className="text-sm text-slate-600">Common in poultry/eggs</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-4 italic">
            Any employee diagnosed with a Big 6 pathogen must be EXCLUDED and cannot return without medical clearance.
          </p>
        </div>
      </main>
    </div>
  );
}