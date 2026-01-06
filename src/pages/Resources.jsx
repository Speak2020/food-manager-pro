import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Lightbulb, ThermometerSun, Refrigerator, 
  Droplets, Sparkles, AlertOctagon, FileText, Download
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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

export default function Resources() {
  const [selectedInfographic, setSelectedInfographic] = useState(null);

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
        <Tabs defaultValue="infographics">
          <TabsList className="mb-6">
            <TabsTrigger value="infographics">Infographics</TabsTrigger>
            <TabsTrigger value="quick-ref">Quick Reference</TabsTrigger>
            <TabsTrigger value="checklists">Checklists</TabsTrigger>
          </TabsList>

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
                  <div className="bg-[#5B21B6] text-white px-4 py-3 border-b-4 border-black">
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
                  <FileText className="w-6 h-6 text-[#5B21B6]" />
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
        </Tabs>
      </main>
    </div>
  );
}