import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, BookOpen, ThermometerSun, AlertTriangle, CheckCircle, Lock, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const modules = [
  {
    id: 'haccp',
    title: 'HACCP Principles',
    description: 'Master the 7 principles of Hazard Analysis Critical Control Point system',
    icon: BookOpen,
    color: 'from-purple-500 to-purple-600',
    duration: '45 min',
    topics: ['Hazard Analysis', 'Critical Control Points', 'Monitoring', 'Corrective Actions', 'Verification', 'Record Keeping']
  },
  {
    id: 'temperature_control',
    title: 'Temperature Control',
    description: 'Learn proper temperature management for food safety',
    icon: ThermometerSun,
    color: 'from-orange-500 to-orange-600',
    duration: '30 min',
    topics: ['Cooking Temps', 'Cooling Methods', 'Hot/Cold Holding', 'Danger Zone', 'Thermometer Calibration']
  },
  {
    id: 'cross_contamination',
    title: 'Cross-Contamination Prevention',
    description: 'Prevent the spread of harmful bacteria in your kitchen',
    icon: AlertTriangle,
    color: 'from-red-500 to-red-600',
    duration: '35 min',
    topics: ['Physical Barriers', 'Color Coding', 'Separate Equipment', 'Proper Storage', 'Cleaning Protocols']
  }
];

export default function TrainingModules() {
  const { data: completedModules = [] } = useQuery({
    queryKey: ['trainingModules'],
    queryFn: () => base44.entities.TrainingModule.list()
  });

  const getModuleProgress = (moduleId) => {
    return completedModules.find(m => m.module_id === moduleId);
  };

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
            <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Interactive Training Modules</h1>
              <p className="text-sm text-slate-500">Complete modules to earn certificates</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Your Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-sky-50 border-2 border-sky-200">
              <p className="text-sm text-slate-600 mb-1">Modules Completed</p>
              <p className="text-3xl font-bold text-[#2E0854]">
                {completedModules.filter(m => m.completed).length} / {modules.length}
              </p>
            </div>
            <div className="p-4 bg-green-50 border-2 border-green-200">
              <p className="text-sm text-slate-600 mb-1">Certificates Earned</p>
              <p className="text-3xl font-bold text-green-600">
                {completedModules.filter(m => m.certificate_url).length}
              </p>
            </div>
            <div className="p-4 bg-amber-50 border-2 border-amber-200">
              <p className="text-sm text-slate-600 mb-1">Total Study Time</p>
              <p className="text-3xl font-bold text-amber-600">
                {completedModules.reduce((sum, m) => sum + (m.time_spent_minutes || 0), 0)} min
              </p>
            </div>
          </div>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => {
            const Icon = module.icon;
            const progress = getModuleProgress(module.id);
            const isCompleted = progress?.completed;

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${module.color} text-white px-6 py-4 border-b-4 border-black`}>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-8 h-8" />
                    {isCompleted && (
                      <div className="bg-white text-green-600 px-2 py-1 border-2 border-black flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs font-bold">Completed</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{module.title}</h3>
                  <p className="text-sm opacity-90">{module.description}</p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{module.duration}</span>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-700 mb-2">Topics Covered:</p>
                    <div className="flex flex-wrap gap-1">
                      {module.topics.slice(0, 3).map((topic, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-slate-100 border border-slate-300">
                          {topic}
                        </span>
                      ))}
                      {module.topics.length > 3 && (
                        <span className="text-xs px-2 py-1 bg-slate-100 border border-slate-300">
                          +{module.topics.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {progress?.quiz_score && (
                    <div className="mb-4 p-3 bg-green-50 border-2 border-green-200">
                      <p className="text-sm font-semibold text-green-800">
                        Final Score: {progress.quiz_score}%
                      </p>
                    </div>
                  )}

                  <Link to={createPageUrl(`ModuleDetail?id=${module.id}`)}>
                    <Button className="w-full bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                      {isCompleted ? 'Review Module' : 'Start Module'}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}