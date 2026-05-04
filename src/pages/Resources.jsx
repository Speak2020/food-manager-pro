import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Lightbulb, ThermometerSun, Refrigerator, 
  Droplets, Sparkles, AlertOctagon, FileText, Download, BookOpen,
  Calendar, CheckCircle, AlertTriangle, UserX, Wifi, Video, Zap, Trophy
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import OfflineDownloadManager from '@/components/offline/OfflineDownloadManager';
import HazardSpottingGame from '@/components/interactive/HazardSpottingGame';

function DownloadFormButton({ formType, fileName }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const response = await base44.functions.invoke('generateFoodSafetyForms', { formType });
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      alert('Failed to generate form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={loading}
      className="w-full bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-sm"
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          Generating...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Download Form (PDF)
        </>
      )}
    </Button>
  );
}

// Infographics
import TemperatureDangerZone from '@/components/infographics/TemperatureDangerZone';
import FridgePyramid from '@/components/infographics/FridgePyramid';
import HandwashingSteps from '@/components/infographics/HandwashingSteps';
import SinkSteps from '@/components/infographics/SinkSteps';
import OutbreakCost from '@/components/infographics/OutbreakCost';

const infographics = [
  { 
    id: 'danger-zone', 
    name: 'Temperature Danger Zone', 
    icon: ThermometerSun,
    component: TemperatureDangerZone,
    week: 4
  },
  { 
    id: 'fridge', 
    name: 'Fridge Pyramid', 
    icon: Refrigerator,
    component: FridgePyramid,
    week: 3
  },
  { 
    id: 'handwashing', 
    name: '20-Second Scrub', 
    icon: Droplets,
    component: HandwashingSteps,
    week: 2
  },
  { 
    id: 'sink', 
    name: 'Sink Success', 
    icon: Sparkles,
    component: SinkSteps,
    week: 5
  },
  { 
    id: 'outbreak', 
    name: 'Cost of Outbreak', 
    icon: AlertOctagon,
    component: OutbreakCost,
    week: 1
  }
];

const quickReferences = [
  {
    title: "Cooking Temperatures",
    items: [
      { label: "Poultry", value: "165°F" },
      { label: "Ground Meat", value: "155°F" },
      { label: "Whole Cuts/Fish", value: "145°F" },
      { label: "Reheating", value: "165°F in 2 hrs" }
    ]
  },
  {
    title: "Storage Temperatures",
    items: [
      { label: "Cold TCS Foods", value: "41°F or lower" },
      { label: "Hot Holding", value: "135°F or higher" },
      { label: "Freezer", value: "0°F or lower" },
      { label: "Danger Zone", value: "41°F - 135°F" }
    ]
  },
  {
    title: "Time Rules",
    items: [
      { label: "7-Day Rule", value: "RTE at 41°F" },
      { label: "Stage 1 Cooling", value: "135→70°F in 2 hrs" },
      { label: "Stage 2 Cooling", value: "70→41°F in 4 hrs" },
      { label: "Shellfish Tags", value: "Keep 90 days" }
    ]
  },
  {
    title: "Sanitizer Concentrations",
    items: [
      { label: "Chlorine", value: "50-99 ppm" },
      { label: "Quaternary Ammonium", value: "200-400 ppm" },
      { label: "Iodine", value: "12.5-25 ppm" },
      { label: "Hot Water", value: "171°F for 30 sec" }
    ]
  }
];

const GAME_IMAGE_URLS = [
  'https://images.unsplash.com/photo-1556910103-2b02b40a8c37?w=600&q=80',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  'https://images.unsplash.com/photo-1556742409-a57eea69581c?w=600&q=80'
];

const prefetchGameAssets = () => {
  GAME_IMAGE_URLS.forEach(url => {
    const img = new Image();
    img.src = url;
  });
};

export default function Resources() {
  const [selectedInfographic, setSelectedInfographic] = useState(null);

  useEffect(() => {
    prefetchGameAssets();
  }, []);

  if (selectedInfographic) {
    const infographic = infographics.find(i => i.id === selectedInfographic);
    const Component = infographic?.component;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
        <header className="bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button 
              onClick={() => setSelectedInfographic(null)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          {Component && <Component />}
        </main>
      </div>
    );
  }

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
            <div className="w-12 h-12 bg-sky-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Study Resources</h1>
              <p className="text-sm text-slate-500">Visual guides and quick references</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Tabs defaultValue="games">
          <TabsList className="mb-6 flex-wrap h-auto gap-2">
            <TabsTrigger value="games">
              <Zap className="w-4 h-4 mr-2" />
              Games & Challenges
            </TabsTrigger>
            <TabsTrigger value="emergency">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency
            </TabsTrigger>
            <TabsTrigger value="help">
              <Lightbulb className="w-4 h-4 mr-2" />
              Help Guide
            </TabsTrigger>
            <TabsTrigger value="offline">
              <Wifi className="w-4 h-4 mr-2" />
              Offline Mode
            </TabsTrigger>
            <TabsTrigger value="infographics">Infographics</TabsTrigger>
            <TabsTrigger value="quick-ref">Quick Reference</TabsTrigger>
            <TabsTrigger value="checklists">Checklists</TabsTrigger>
            <TabsTrigger value="forms">Downloadable Forms</TabsTrigger>
            <TabsTrigger value="video-content">
              <Video className="w-4 h-4 mr-2" />
              Video Content
            </TabsTrigger>
            <TabsTrigger value="practice-test">Practice Tests</TabsTrigger>
            <TabsTrigger value="food-code">FDA Food Code 2022</TabsTrigger>
          </TabsList>

          {/* Games & Challenges */}
          <TabsContent value="games">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-red-500 to-orange-600 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-8 h-8" />
                  <h2 className="text-2xl font-bold">Interactive Challenges</h2>
                </div>
                <p className="text-orange-100">
                  Master real-world food safety scenarios with hands-on, interactive mini-games designed to prepare you for the exam.
                </p>
              </motion.div>

              <HazardSpottingGame onComplete={() => {
                toast.success('Great job! Continue to the next challenge.');
              }} />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <h3 className="font-bold text-lg text-slate-800 mb-4">Why Interactive Games?</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 border-2 border-black flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Scenario-Based Learning</p>
                      <p className="text-sm text-slate-600">The actual ServSafe exam includes scenario questions. Practice spotting hazards in real kitchen situations.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 border-2 border-black flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Fast Response Training</p>
                      <p className="text-sm text-slate-600">5-second challenges train you to identify violations quickly—just like real kitchen emergencies.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 border-2 border-black flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Earn Points & Badges</p>
                      <p className="text-sm text-slate-600">Complete challenges to earn bonus points that boost your Exam Readiness Score.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </TabsContent>

          {/* Emergency Response Guide */}
          <TabsContent value="emergency">
            <div className="space-y-6">
              <div className="bg-red-600 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-8 h-8 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Emergency Response Protocols</h3>
                    <p className="text-red-100">Quick reference guide for food safety emergencies. For life-threatening situations, call 911 first.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Health Inspector Arrived */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <Wifi className="w-6 h-6 text-red-600 dark:text-red-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Health Inspector Arrived</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-red-600 dark:text-red-400">First 60 Seconds:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Greet inspector professionally</li>
                      <li>Ask for identification</li>
                      <li>Designate employee to accompany</li>
                      <li>Alert all staff quietly</li>
                    </ul>
                    <p className="font-bold text-red-600 dark:text-red-400 mt-3">Documents Needed:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Valid permit displayed</li>
                      <li>Temperature logs</li>
                      <li>Employee health records</li>
                      <li>Cleaning schedules</li>
                    </ul>
                  </div>
                </div>

                {/* Employee Illness */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Employee Vomited / Ill</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-orange-600 dark:text-orange-400">Immediate Action:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Remove employee from food area</li>
                      <li>Clean and sanitize affected areas</li>
                      <li>Document time and symptoms</li>
                      <li>Check for Big 6 symptoms</li>
                    </ul>
                    <p className="font-bold text-orange-600 dark:text-orange-400 mt-3">Exclude If:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Vomiting or diarrhea</li>
                      <li>Jaundice</li>
                      <li>Diagnosed with Big 6</li>
                      <li>Sore throat with fever (HSP only)</li>
                    </ul>
                  </div>
                </div>

                {/* Power Outage */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Power Outage</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-amber-600 dark:text-amber-400">Immediate Actions:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Keep cooler/freezer doors closed</li>
                      <li>Begin temperature monitoring</li>
                      <li>Stop accepting new orders</li>
                      <li>Note time of outage</li>
                    </ul>
                    <p className="font-bold text-amber-600 dark:text-amber-400 mt-3">Food Safety Timeline:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Freezer: Safe 48 hours if full, 24 if half-full (doors closed)</li>
                      <li>Refrigerator: Safe 4 hours (doors closed)</li>
                      <li>Discard if temp exceeds 41°F for 4+ hours</li>
                      <li>Check all TCS foods with thermometer</li>
                    </ul>
                  </div>
                </div>

                {/* Refrigeration Failure */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <Refrigerator className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Walk-in Cooler Failure</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-blue-600 dark:text-blue-400">Decision Criteria:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Check temp logs - when did failure start?</li>
                      <li>If under 41°F: Repair ASAP, monitor closely</li>
                      <li>If 41-70°F for under 4 hours: Move to backup</li>
                      <li>If above 70°F or 4+ hours: Discard TCS foods</li>
                    </ul>
                    <p className="font-bold text-blue-600 dark:text-blue-400 mt-3">Emergency Actions:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Transfer food to backup units</li>
                      <li>Add ice to maintain temp</li>
                      <li>86 menu items you can't safely store</li>
                      <li>Document losses for insurance</li>
                    </ul>
                  </div>
                </div>

                {/* Suspected Outbreak */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-6 h-6 text-red-700 dark:text-red-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Suspected Foodborne Outbreak</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-red-700 dark:text-red-400">Critical First Steps:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Contact local health department immediately</li>
                      <li>Preserve suspect foods (do not discard yet)</li>
                      <li>Collect customer contact information</li>
                      <li>Document all details: dates, times, menu items</li>
                    </ul>
                    <p className="font-bold text-red-700 dark:text-red-400 mt-3">Do NOT:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Admit fault or liability</li>
                      <li>Speak to media without legal counsel</li>
                      <li>Discard evidence before health dept arrival</li>
                      <li>Continue operating without clearance</li>
                    </ul>
                  </div>
                </div>

                {/* Sewage Backup */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-6 h-6 text-purple-700 dark:text-purple-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Sewage Backup / Contamination</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-purple-700 dark:text-purple-400">IMMEDIATE CLOSURE REQUIRED</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Stop all operations immediately</li>
                      <li>Evacuate staff from contaminated areas</li>
                      <li>Call licensed plumber</li>
                      <li>Notify health department</li>
                    </ul>
                    <p className="font-bold text-purple-700 dark:text-purple-400 mt-3">Before Reopening:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Professional cleaning and sanitizing required</li>
                      <li>Discard all exposed food and single-use items</li>
                      <li>Health department inspection required</li>
                      <li>Document all actions taken</li>
                    </ul>
                  </div>
                </div>

                {/* Customer Complaint */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertOctagon className="w-6 h-6 text-orange-700 dark:text-orange-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Customer Illness Complaint</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-orange-700 dark:text-orange-400">What to Say:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>"I'm sorry to hear you're not feeling well"</li>
                      <li>"Can you tell me when you visited and what you ate?"</li>
                      <li>"May I have your contact information?"</li>
                      <li>"We take this very seriously and will investigate"</li>
                    </ul>
                    <p className="font-bold text-orange-700 dark:text-orange-400 mt-3">What NOT to Say:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>"It wasn't our food" - Never blame customer</li>
                      <li>"We'll pay your medical bills" - Legal liability</li>
                      <li>"No one else got sick" - Dismissive</li>
                      <li>Any admission of fault or negligence</li>
                    </ul>
                  </div>
                </div>

                {/* Fire/Smoke Damage */}
                <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-6 h-6 text-red-800 dark:text-red-400" />
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Kitchen Fire / Smoke Damage</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-red-800 dark:text-red-400">Post-Fire Protocol:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Do not resume operations until cleared</li>
                      <li>Discard all exposed food (smoke contamination)</li>
                      <li>Inspect suppression system before reuse</li>
                      <li>Document damage for insurance</li>
                    </ul>
                    <p className="font-bold text-red-800 dark:text-red-400 mt-3">Required Inspections:</p>
                    <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
                      <li>Fire marshal clearance</li>
                      <li>Building inspector (structural)</li>
                      <li>Health department approval</li>
                      <li>Equipment safety certification</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Emergency Contact Information */}
              <div className="bg-red-900 border-4 border-red-400 p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-bold mb-4">Emergency Contact Numbers</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-bold mb-1">Life-Threatening Emergency</p>
                    <p className="text-3xl font-bold">911</p>
                  </div>
                  <div>
                    <p className="font-bold mb-1">Poison Control Center</p>
                    <p className="text-3xl font-bold">1-800-222-1222</p>
                  </div>
                  <div>
                    <p className="font-bold mb-1">Local Health Department</p>
                    <p className="text-sm text-red-200">Look up your local health department contact and keep it accessible</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="help">
            <div className="space-y-6">
              {/* Introduction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Lightbulb className="w-8 h-8" />
                  <h2 className="text-2xl font-bold">App Features Guide</h2>
                </div>
                <p className="text-purple-100">
                  Welcome to Food Manager Pro! This guide explains all the features available to help you master ServSafe Manager certification.
                </p>
              </motion.div>

              {/* Learning Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-sky-400 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-black">📚 Learning Features</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-sky-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">5-Week Curriculum</h4>
                    <p className="text-sm text-slate-600">
                      Complete training program covering all ServSafe Manager topics. Each week focuses on a specific domain with lessons, quizzes, and infographics. Progress is tracked automatically.
                    </p>
                  </div>
                  <div className="border-l-4 border-sky-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Interactive Lab</h4>
                    <p className="text-sm text-slate-600">
                      Hands-on learning modules with mini-quizzes, drag-and-drop hazard identification exercises, and scenario-based simulations to reinforce your knowledge.
                    </p>
                  </div>
                  <div className="border-l-4 border-sky-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">AI Tutor</h4>
                    <p className="text-sm text-slate-600">
                      Ask questions about any lesson topic and get instant, personalized explanations. Available within each lesson for immediate help when you're stuck.
                    </p>
                  </div>
                  <div className="border-l-4 border-sky-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Flashcards</h4>
                    <p className="text-sm text-slate-600">
                      Master key concepts with spaced repetition flashcards. Categories include pathogens, temperatures, procedures, and definitions. Track your mastery level for each card.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Practice & Assessment */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-amber-400 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-black">✅ Practice & Assessment</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-amber-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Practice Exams</h4>
                    <p className="text-sm text-slate-600">
                      Take full 40-question practice exams or domain-specific tests. Choose from Standard (40Q), Extended (80Q), or Comprehensive (200Q) formats. Instant feedback with explanations and AI-generated study recommendations for weak areas.
                    </p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Exam Readiness Score</h4>
                    <p className="text-sm text-slate-600">
                      Real-time assessment of your readiness based on lessons completed, flashcards mastered, practice exam scores, and study consistency. Get personalized recommendations.
                    </p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Study Path</h4>
                    <p className="text-sm text-slate-600">
                      Personalized learning recommendations based on your performance. Identifies weak areas, suggests next steps, and estimates days until exam-ready.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Real-World Tools */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-green-500 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-white">🔧 Real-World Tools</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Temp Checker</h4>
                    <p className="text-sm text-slate-600">
                      Instant temperature safety verification tool. Enter food type and temperature to check if it meets safety standards with detailed guidance.
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Smart Fridge</h4>
                    <p className="text-sm text-slate-600">
                      Virtual walk-in cooler simulator. Practice proper food storage hierarchy, manage inventory, and learn correct placement to prevent cross-contamination.
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Staff Health Tracker</h4>
                    <p className="text-sm text-slate-600">
                      Track employee illness symptoms and get instant recommendations on whether to exclude or restrict from work based on Big 6 criteria.
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Sanitation Station</h4>
                    <p className="text-sm text-slate-600">
                      Calculate correct sanitizer concentrations for chlorine, quaternary ammonium, and iodine solutions. Includes test strip verification guidance.
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Scenarios</h4>
                    <p className="text-sm text-slate-600">
                      Practice real-world food safety situations with interactive scenarios. Make decisions and receive immediate feedback on your choices.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Gamification & Progress */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-purple-500 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-white">🏆 Gamification & Progress</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Points System</h4>
                    <p className="text-sm text-slate-600">
                      Earn points for completing lessons (50pts), mastering flashcards (10pts), passing quizzes (100pts), and completing practice exams (200pts). Track your total on every page.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Badges & Achievements</h4>
                    <p className="text-sm text-slate-600">
                      Unlock badges for milestones like "First Steps" (1 lesson), "Speed Learner" (5 lessons in 1 day), "Week Warrior" (complete a full week), and more. View all achievements in your profile.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Study Streaks</h4>
                    <p className="text-sm text-slate-600">
                      Build daily study habits. Complete any lesson or quiz to maintain your streak. Earn bonus points for 3-day, 7-day, and 30-day streaks.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Study Timer</h4>
                    <p className="text-sm text-slate-600">
                      Set daily study goals and track your time. Visual progress indicator shows how close you are to your daily target. Default is 15 minutes per day.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Study Resources */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-orange-500 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-white">📖 Study Resources</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Infographics</h4>
                    <p className="text-sm text-slate-600">
                      Visual guides for key concepts: Temperature Danger Zone, Fridge Pyramid, Handwashing Steps, Sink Success (3-compartment), and Outbreak Cost. Available for each week.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Quick Reference Cards</h4>
                    <p className="text-sm text-slate-600">
                      At-a-glance tables for cooking temperatures, storage temperatures, time rules, and sanitizer concentrations. Perfect for quick review before exams.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Downloadable Forms</h4>
                    <p className="text-sm text-slate-600">
                      Professional PDF forms for your restaurant: TCS Food Date Marking Log, Temperature Logs, Pest Control Log, Equipment Maintenance, and Employee Illness Reporting.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Video Content</h4>
                    <p className="text-sm text-slate-600">
                      Curated YouTube videos covering ServSafe courses, practice tests, handwashing, temperature control, and more. Includes official ServSafe playlists.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Emergency Protocols</h4>
                    <p className="text-sm text-slate-600">
                      Quick-action guides for emergencies: Health inspector arrivals, employee illness, power outages, refrigeration failure, suspected outbreaks, and more. Critical contact numbers included.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Offline Study Mode</h4>
                    <p className="text-sm text-slate-600">
                      Download all study materials to your device. Access curriculum, flashcards, and resources even without internet connection. Perfect for studying on the go.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Exam Preparation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-red-500 px-6 py-4 border-b-4 border-black">
                  <h3 className="font-bold text-lg text-white">🎯 Exam Preparation</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Schedule Exam</h4>
                    <p className="text-sm text-slate-600">
                      Find official ServSafe testing centers near you and schedule your certification exam. Direct links to registration and preparation resources.
                    </p>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">Certificate Download</h4>
                    <p className="text-sm text-slate-600">
                      Upon completing all curriculum and passing practice exams, download your personalized certificate of completion to showcase your achievement.
                    </p>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-bold text-slate-800 mb-2">FDA Food Code 2022</h4>
                    <p className="text-sm text-slate-600">
                      Access the complete, official FDA Food Code document - the source material for the ServSafe exam. Includes all 8 chapters and supplemental materials.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Getting Started Tips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-teal-500 to-teal-600 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white"
              >
                <h3 className="font-bold text-lg mb-3">💡 Getting Started Tips</h3>
                <ul className="space-y-2 text-sm">
                  <li>• <strong>Start with Week 1</strong> - Build a strong foundation with the basics of food safety</li>
                  <li>• <strong>Use the Study Timer</strong> - Aim for at least 15 minutes daily to build consistency</li>
                  <li>• <strong>Practice Flashcards</strong> - Review cards regularly using spaced repetition for long-term retention</li>
                  <li>• <strong>Take Practice Exams</strong> - Test yourself weekly to identify weak areas</li>
                  <li>• <strong>Leverage AI Tutor</strong> - Don't hesitate to ask questions when concepts are unclear</li>
                  <li>• <strong>Track Your Progress</strong> - Check your Exam Readiness Score and Study Path regularly</li>
                  <li>• <strong>Use Real-World Tools</strong> - Apply concepts with Temp Checker, Smart Fridge, and Scenarios</li>
                  <li>• <strong>Download for Offline</strong> - Study anywhere by enabling offline mode</li>
                </ul>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="offline">
            <div className="space-y-6">
              {/* Offline Mode Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-sky-500 to-blue-600 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white"
              >
                <div className="flex items-center gap-4 mb-3">
                  <Wifi className="w-10 h-10" />
                  <div>
                    <h2 className="text-2xl font-bold">Offline Study Mode</h2>
                    <p className="text-sky-100">Study anywhere, even without internet!</p>
                  </div>
                </div>
                <p className="text-white/90 mb-4">
                  Download all study materials to your device for offline access. Perfect for studying during commutes, breaks, or anywhere without reliable internet.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded border-2 border-white/30">
                    <p className="font-bold mb-1">📚 Full Curriculum</p>
                    <p className="text-xs text-white/80">All lessons & content</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded border-2 border-white/30">
                    <p className="font-bold mb-1">🎴 Flashcards</p>
                    <p className="text-xs text-white/80">Complete card collection</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded border-2 border-white/30">
                    <p className="font-bold mb-1">📊 Progress Syncs</p>
                    <p className="text-xs text-white/80">Auto-sync when online</p>
                  </div>
                </div>
              </motion.div>

              <OfflineDownloadManager />
            </div>
          </TabsContent>

          <TabsContent value="infographics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {infographics.map((info, index) => (
                <motion.button
                  key={info.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedInfographic(info.id)}
                  className="p-6 bg-white border-4 border-black text-left hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <info.icon className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">{info.name}</h3>
                      <p className="text-sm text-slate-500">Week {info.week}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quick-ref">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickReferences.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="bg-[#2E0854] text-white px-4 py-3 border-b-4 border-black">
                    <h3 className="font-semibold">{section.title}</h3>
                  </div>
                  <div className="p-4">
                    {section.items.map((item, idx) => (
                      <div 
                        key={idx}
                        className={`flex justify-between py-2 ${idx !== section.items.length - 1 ? 'border-b border-slate-100' : ''}`}
                      >
                        <span className="text-slate-600">{item.label}</span>
                        <span className="font-semibold text-slate-800">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="checklists">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-6 h-6 text-[#2E0854]" />
                  <h3 className="font-semibold text-slate-800">Manager's Daily Checklist</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    "Check refrigerator/freezer temperatures",
                    "Verify handwashing stations are stocked",
                    "Review staff health status",
                    "Inspect food deliveries",
                    "Monitor food prep temperatures",
                    "Check hot/cold holding temps",
                    "Verify sanitizer concentrations",
                    "Inspect for signs of pests"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 bg-gray-50 border-2 border-gray-300">
                      <div className="w-5 h-5 border-2 border-black" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-6 h-6 text-sky-500" />
                  <h3 className="font-semibold text-slate-800">Staff Hygiene Checklist</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    "Clean uniform or apron worn",
                    "Hair restraint in place",
                    "No jewelry (except plain wedding band)",
                    "Nails clean and trimmed",
                    "No illness symptoms present",
                    "Hands washed before starting",
                    "No eating/drinking in prep areas"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 bg-gray-50 border-2 border-gray-300">
                      <div className="w-5 h-5 border-2 border-black" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="forms">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* TCS Food Tracker */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">TCS Food Date Marking Log</h3>
                      <p className="text-sm text-[#ddd6fe]">7-Day Rule Tracking Form</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Track ready-to-eat TCS foods to ensure they're used or discarded within 7 days. 
                    Essential for compliance with food safety regulations.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Track prep dates automatically</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Calculate discard dates (Day 7)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Color-coded expiration alerts</span>
                    </div>
                  </div>

                  <div className="bg-sky-50 border-2 border-sky-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">💡 Tip:</span> Print this form weekly and post it near your coolers.
                    </p>
                  </div>

                  <a 
                    href="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/tcs-tracker-form.pdf"
                    download="TCS-Food-Tracker.pdf"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download Form (PDF)
                  </a>
                </div>
              </motion.div>

              {/* Cooler Temperature Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-sky-400 to-sky-500 text-black px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Refrigerator className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Cooler Temperature Log</h3>
                      <p className="text-sm">Refrigerator Monitoring Form</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Log refrigerator temperatures twice daily to ensure safe cold storage at 41°F or lower.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>AM & PM temperature checks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Multiple cooler sections</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Corrective action notes</span>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">⚠️ Standard:</span> Coolers must be 41°F or lower.
                    </p>
                  </div>

                  <DownloadFormButton formType="cooler-temp" fileName="Cooler-Temperature-Log.pdf" />
                </div>
              </motion.div>

                  {/* Freezer Temperature Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <ThermometerSun className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Freezer Temperature Log</h3>
                      <p className="text-sm text-blue-100">Frozen Storage Monitoring</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Monitor freezer temperatures daily to maintain proper frozen food storage at 0°F or lower.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Daily temperature recording</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Multiple freezer units</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Action taken documentation</span>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">⚠️ Standard:</span> Freezers must be 0°F or lower.
                    </p>
                  </div>

                  <DownloadFormButton formType="freezer-temp" fileName="Freezer-Temperature-Log.pdf" />
                </div>
              </motion.div>

                  {/* Pest Control Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Pest Control Log</h3>
                      <p className="text-sm text-orange-100">IPM Service Records</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Document pest control operator visits, treatments applied, and follow-up actions required.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>PCO visit dates & services</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Pest sightings documentation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Treatment & corrective actions</span>
                    </div>
                  </div>

                  <div className="bg-sky-50 border-2 border-sky-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">💡 Tip:</span> Keep PCO service contracts and licenses on file.
                    </p>
                  </div>

                  <DownloadFormButton formType="pest-control" fileName="Pest-Control-Log.pdf" />
                </div>
              </motion.div>

                  {/* Equipment Maintenance Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-gray-700 to-gray-800 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Equipment Maintenance Log</h3>
                      <p className="text-sm text-gray-300">Service & Repair Records</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Track equipment maintenance, repairs, and calibration to ensure optimal performance and food safety.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Equipment service schedule</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Repair documentation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Thermometer calibration log</span>
                    </div>
                  </div>

                  <div className="bg-sky-50 border-2 border-sky-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">💡 Tip:</span> Keep warranty info and technician contacts.
                    </p>
                  </div>

                  <DownloadFormButton formType="equipment-maintenance" fileName="Equipment-Maintenance-Log.pdf" />
                </div>
              </motion.div>

                  {/* Fire Suppression Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <AlertOctagon className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Fire Suppression System Log</h3>
                      <p className="text-sm text-red-100">Inspection & Service Records</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Document hood suppression system inspections, testing, and maintenance per NFPA standards.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Semi-annual inspections</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>System testing records</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Fire extinguisher checks</span>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">⚠️ Required:</span> Professional inspection every 6 months.
                    </p>
                  </div>

                  <DownloadFormButton formType="fire-suppression" fileName="Fire-Suppression-Log.pdf" />
                </div>
              </motion.div>

                  {/* Employee Illness Reporting Log */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <UserX className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Employee Illness Reporting Log</h3>
                      <p className="text-sm text-pink-100">Exclusion & Restriction Records</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Track employee illness reports, symptoms, and work restrictions to prevent foodborne illness outbreaks.
                  </p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Symptom documentation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Exclusion/restriction dates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Medical clearance tracking</span>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-4">
                    <p className="text-xs text-slate-600">
                      <span className="font-bold">⚠️ Big 6:</span> Norovirus, Hepatitis A, Salmonella, Shigella, E. coli, typhoid.
                    </p>
                  </div>

                  <DownloadFormButton formType="employee-illness" fileName="Employee-Illness-Log.pdf" />
                </div>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="video-content">
            <div className="space-y-6">
              {/* ServSafe Practice Test 2026 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">ServSafe Practice Test 2026</h3>
                      <p className="text-sm text-green-100">Certification exam study guide</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/ibf3PW3rxT0"
                      title="ServSafe Manager Practice Test 2026"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    Practice test with detailed explanations to help you prepare for the ServSafe Manager certification exam.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=ibf3PW3rxT0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>

              {/* Handwashing Video */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Droplets className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Proper Handwashing Protocols</h3>
                      <p className="text-sm text-blue-100">Essential for preventing foodborne illness</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/sSl2BkpG-vk"
                      title="Proper Handwashing Techniques"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    This video demonstrates the critical 20-second handwashing process, a fundamental step in ensuring food safety.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=sSl2BkpG-vk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>

              {/* Temperature Control Video */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <ThermometerSun className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Time & Temperature Control</h3>
                      <p className="text-sm text-red-100">Critical food safety management</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/SgG9KYwUmyA"
                      title="Food Safety Time and Temperature Management"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    Master time and temperature management for potentially hazardous foods - one of the most critical aspects of food safety.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=SgG9KYwUmyA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>

              {/* Cooling Methods Video */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <ThermometerSun className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Proper Food Cooling Techniques</h3>
                      <p className="text-sm text-orange-100">Prevent bacterial growth in the Danger Zone</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/Vfv5CiD_QXM"
                      title="Proper Food Cooling Techniques"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    Learn the two-stage cooling process and effective methods to rapidly cool hot foods, keeping them out of the temperature danger zone.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=Vfv5CiD_QXM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>

              {/* Basic Temperature Control */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-sky-400 to-sky-500 text-black px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <ThermometerSun className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Basic Temperature Control</h3>
                      <p className="text-sm">Chapter 3: Avoiding cross-contamination</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/JpjfvDMsLmc"
                      title="Basic Food Safety Temperature Control"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    Part of a 6-part series covering basic food safety essentials, focusing on temperature control and cross-contamination prevention.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=JpjfvDMsLmc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>

              {/* ServSafe 7th Edition */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">ServSafe 7th Edition - Complete Series</h3>
                      <p className="text-sm text-purple-100">YouTube playlist with all chapters</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Complete video series covering all ServSafe Manager topics including bacteria control, cross-contamination, and regulatory compliance.
                  </p>
                  <a
                    href="https://www.youtube.com/playlist?list=PLwgd9pysYX2QVehFf0NnXa49Spphjhz56"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    View Full Playlist on YouTube
                  </a>
                </div>
              </motion.div>

              {/* ServSafe Manager Training Playlist */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Video className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">ServSafe Manager Training Playlist</h3>
                      <p className="text-sm">Complete coursebook video series</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Full training series based on the ServSafe 7th Edition Coursebook. Perfect for high school students and new food service professionals.
                  </p>
                  <a
                    href="https://www.youtube.com/playlist?list=PLEvxZQqjO8EBCA87GR97iw4MEzfjcN70a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    View Full Playlist on YouTube
                  </a>
                </div>
              </motion.div>

              {/* Official ServSafe Channel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Official ServSafe YouTube Channel</h3>
                      <p className="text-sm text-green-100">Industry leader in food safety training</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-slate-700 mb-4">
                    Access the official ServSafe playlist with best practices in food safety. Over 8 million professionals certified worldwide.
                  </p>
                  <a
                    href="https://www.youtube.com/playlist?list=PLWyMTadJPB0-xuEJKqzk7VkAG4OxTC0Pr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    View Official Channel
                  </a>
                </div>
              </motion.div>

              {/* User-Submitted Video */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-4 border-b-4 border-black">
                  <div className="flex items-center gap-3">
                    <Video className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">Food Safety Training Resource</h3>
                      <p className="text-sm text-teal-100">Additional study material</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="aspect-video w-full mb-4">
                    <iframe
                      src="https://www.youtube.com/embed/71bKF2lE37E"
                      title="Food Safety Training"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-4 border-black"
                    ></iframe>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">
                    Supplemental food safety training video covering essential concepts for food service professionals.
                  </p>
                  <a
                    href="https://www.youtube.com/watch?v=71bKF2lE37E"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.048 6.007c-.272-.942-.962-1.72-1.895-1.992-1.631-.472-8.12-.472-8.12-.472s-6.49 0-8.12.472c-.933.272-1.623 1.05-1.895 1.992-.472 1.63-.472 5.074-.472 5.074s0 3.444.472 5.074c.272.942.962 1.72 1.895 1.992 1.63.472 8.12.472 8.12.472s6.49 0 8.12-.472c.933-.272 1.623-1.05 1.895-1.992.472-1.63.472-5.074.472-5.074s0-3.444-.472-5.074zM9.545 15.405V8.595l6.072 3.405-6.072 3.405z"/></svg>
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="practice-test">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 border-b-4 border-black">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold text-lg">Official ServSafe Practice Test</h3>
                      <p className="text-sm text-green-100">40 Questions + Answer Key</p>
                    </div>
                  </div>
                  <a 
                    href="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/1b7dea4c3_PraticeTestandAnswerKey-English.pdf" 
                    download="ServSafe-Practice-Test.pdf"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                  >
                    <Download className="w-3 h-3" />
                    Download
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-6 bg-green-50 border-2 border-green-200 p-4">
                  <p className="text-sm text-slate-700">
                    <span className="font-bold">📝 Official ServSafe Material:</span> This practice test contains 40 questions 
                    that mirror the format and difficulty of the real ServSafe Manager exam. Use this to assess your readiness!
                  </p>
                </div>

                {/* PDF Viewer */}
                <div className="border-4 border-black">
                  <iframe
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/1b7dea4c3_PraticeTestandAnswerKey-English.pdf"
                    className="w-full h-[700px]"
                    title="ServSafe Practice Test"
                  />
                </div>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="food-code">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] text-white px-6 py-4 border-b-4 border-black">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold text-lg">FDA Food Code 2022</h3>
                      <p className="text-sm text-[#ddd6fe]">Official U.S. Food and Drug Administration Guidelines</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-6 bg-green-50 border-2 border-green-200 p-4">
                  <p className="text-sm text-slate-700 mb-3">
                    <span className="font-bold">📥 Download Complete Document:</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href="https://www.fda.gov/media/164194/download"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                    >
                      <Download className="w-3 h-3" />
                      Full PDF (4.75 MB)
                    </a>
                    <a 
                      href="https://www.fda.gov/media/184685/download"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 bg-white hover:bg-slate-50 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-xs"
                    >
                      <Download className="w-3 h-3" />
                      Print Version (6.28 MB)
                    </a>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-slate-800 mb-3">About This Document</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    The FDA Food Code is the federal model code that provides scientifically sound technical and legal guidance 
                    for regulating the retail and food service industry. It represents FDA's best advice for a uniform system 
                    of provisions that address food safety and protection.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-center text-xs">
                    <div className="p-3 bg-sky-50 border-2 border-sky-200">
                      <p className="font-bold text-[#2E0854]">8 Chapters</p>
                      <p className="text-slate-600">Comprehensive</p>
                    </div>
                    <div className="p-3 bg-sky-50 border-2 border-sky-200">
                      <p className="font-bold text-[#2E0854]">2022 Edition</p>
                      <p className="text-slate-600">Latest Version</p>
                    </div>
                    <div className="p-3 bg-sky-50 border-2 border-sky-200">
                      <p className="font-bold text-[#2E0854]">Official</p>
                      <p className="text-slate-600">FDA Resource</p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-bold text-slate-800 mb-3">What's Inside</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    {[
                      { chapter: "Chapter 1", title: "Purpose and Definitions" },
                      { chapter: "Chapter 2", title: "Management and Personnel" },
                      { chapter: "Chapter 3", title: "Food" },
                      { chapter: "Chapter 4", title: "Equipment, Utensils, and Linens" },
                      { chapter: "Chapter 5", title: "Water, Plumbing, and Waste" },
                      { chapter: "Chapter 6", title: "Physical Facilities" },
                      { chapter: "Chapter 7", title: "Poisonous or Toxic Materials" },
                      { chapter: "Chapter 8", title: "Compliance and Enforcement" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-3 bg-slate-50 border-2 border-slate-200">
                        <div className="w-6 h-6 bg-[#2E0854] border-2 border-black flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{item.chapter}</p>
                          <p className="text-slate-600">{item.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 border-2 border-amber-200 p-4">
                  <p className="text-sm text-slate-700">
                    <span className="font-bold">📚 Study Tip:</span> This is the source material that the ServSafe exam is based on. 
                    Use it as a reference when you need detailed explanations of regulations and requirements.
                  </p>
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}