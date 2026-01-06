import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, AlertTriangle, Phone, ClipboardList, 
  Users, Package, FileText, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const CRISIS_STEPS = [
  {
    id: 1,
    title: 'Identify & Remove Suspected Food',
    icon: Package,
    description: 'Immediately identify the suspected food item and remove it from inventory',
    fields: [
      { name: 'food_item', label: 'Suspected Food Item', type: 'text', placeholder: 'e.g., Chicken Caesar Salad' },
      { name: 'lot_code', label: 'Lot/Batch Code (if applicable)', type: 'text', placeholder: 'Optional' },
      { name: 'removal_time', label: 'Time Removed', type: 'time' }
    ]
  },
  {
    id: 2,
    title: 'Identify Staff on Duty',
    icon: Users,
    description: 'Gather a list of all staff members who were working at the time of suspected contamination',
    fields: [
      { name: 'date_of_service', label: 'Date of Service', type: 'date' },
      { name: 'shift', label: 'Shift', type: 'text', placeholder: 'e.g., Lunch, Dinner' },
      { name: 'staff_list', label: 'Staff Names', type: 'textarea', placeholder: 'List all staff members on duty...' }
    ]
  },
  {
    id: 3,
    title: 'Log Affected Guest Information',
    icon: ClipboardList,
    description: 'Document symptoms and contact information of all affected guests',
    fields: [
      { name: 'guest_count', label: 'Number of Affected Guests', type: 'number' },
      { name: 'symptoms', label: 'Reported Symptoms', type: 'textarea', placeholder: 'e.g., Vomiting, diarrhea, fever...' },
      { name: 'guest_contacts', label: 'Guest Contact Information', type: 'textarea', placeholder: 'Names, phone numbers, emails...' }
    ]
  },
  {
    id: 4,
    title: 'Notify Regulatory Authority',
    icon: Phone,
    description: 'Contact your local health department immediately',
    fields: [
      { name: 'authority_contacted', label: 'Authority Contacted', type: 'text', placeholder: 'e.g., County Health Department' },
      { name: 'contact_person', label: 'Contact Person/Inspector Name', type: 'text' },
      { name: 'phone_number', label: 'Phone Number', type: 'tel' },
      { name: 'time_reported', label: 'Time Reported', type: 'time' }
    ]
  }
];

export default function CrisisMode() {
  const [isActivated, setIsActivated] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [formData, setFormData] = useState({});

  const handleActivate = () => {
    setIsActivated(true);
  };

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleStepComplete = (stepId) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-red-100">
      <header className="bg-red-600 border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <AlertTriangle className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CRISIS MANAGEMENT</h1>
              <p className="text-sm text-white/90">Foodborne Illness Outbreak Response</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!isActivated ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-red-600 border-4 border-black mx-auto mb-4 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <AlertTriangle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Suspected Foodborne Illness Outbreak?</h2>
              <p className="text-slate-700 mb-6">
                Activate this crisis protocol to get immediate step-by-step guidance for handling a suspected outbreak.
              </p>
            </div>

            <div className="bg-red-50 border-4 border-red-300 p-6 mb-6">
              <h3 className="font-bold mb-3 text-red-800">⚠️ When to Activate:</h3>
              <ul className="space-y-2 text-sm text-red-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>Two or more people become ill after eating the same food</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>Illness involves severe symptoms (bloody diarrhea, high fever)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>A customer reports illness that may be foodborne</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>Health department contacts you about potential outbreak</span>
                </li>
              </ul>
            </div>

            <Button 
              onClick={handleActivate}
              className="w-full bg-red-600 hover:bg-red-700 text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
            >
              <AlertTriangle className="w-6 h-6 mr-2" />
              ACTIVATE CRISIS PROTOCOL
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Crisis Active Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-600 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center animate-pulse">
                    <AlertTriangle className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">CRISIS PROTOCOL ACTIVE</h3>
                    <p className="text-white/90">Complete all steps below immediately</p>
                  </div>
                </div>
                <div className="text-white text-right">
                  <div className="text-3xl font-bold">{completedSteps.length}/4</div>
                  <div className="text-sm">Completed</div>
                </div>
              </div>
            </motion.div>

            {/* Crisis Steps */}
            {CRISIS_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = completedSteps.includes(step.id);

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
                    isCompleted ? 'bg-green-100' : 'bg-white'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                        isCompleted ? 'bg-green-500' : 'bg-red-600'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6 text-white" />
                        ) : (
                          <StepIcon className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-bold">
                              Step {step.id}: {step.title}
                            </h3>
                            <p className="text-slate-600 text-sm mt-1">{step.description}</p>
                          </div>
                          <Button
                            onClick={() => toggleStepComplete(step.id)}
                            className={`${
                              isCompleted 
                                ? 'bg-green-500 hover:bg-green-600' 
                                : 'bg-black hover:bg-gray-800'
                            } text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold`}
                          >
                            {isCompleted ? 'Completed' : 'Mark Complete'}
                          </Button>
                        </div>

                        <div className="mt-4 space-y-4">
                          {step.fields.map(field => (
                            <div key={field.name}>
                              <Label className="font-bold">{field.label}</Label>
                              {field.type === 'textarea' ? (
                                <Textarea
                                  value={formData[field.name] || ''}
                                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                                  placeholder={field.placeholder}
                                  className="mt-2 border-2 border-black"
                                  rows={3}
                                />
                              ) : (
                                <Input
                                  type={field.type}
                                  value={formData[field.name] || ''}
                                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                                  placeholder={field.placeholder}
                                  className="mt-2 border-2 border-black"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Action Buttons */}
            {completedSteps.length === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <CheckCircle className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">All Steps Completed</h3>
                    <p className="text-white/90">Crisis protocol documentation complete</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button 
                    onClick={handlePrintReport}
                    className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Print Report
                  </Button>
                  <Button 
                    onClick={() => {
                      setIsActivated(false);
                      setCompletedSteps([]);
                      setFormData({});
                    }}
                    variant="outline"
                    className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    Reset Protocol
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Important Reminders */}
            <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-bold text-lg mb-4">📋 Critical Reminders</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-red-600">•</span>
                  <span><strong>Preserve evidence:</strong> Save food samples, packaging, and labels</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-red-600">•</span>
                  <span><strong>Do not discard suspected food</strong> until instructed by health department</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-red-600">•</span>
                  <span><strong>Cooperate fully</strong> with health department investigation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-red-600">•</span>
                  <span><strong>Maintain confidentiality</strong> of affected individuals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-red-600">•</span>
                  <span><strong>Document everything</strong> - dates, times, people, actions taken</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}