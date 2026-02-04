import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, AlertTriangle, Zap, Phone, Clock, Shield, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';

export default function CrisisCoach() {
  const [activeScenario, setActiveScenario] = useState(null);
  const [customInput, setCustomInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const emergencyScenarios = [
    {
      id: 'health-inspector',
      icon: Shield,
      title: 'Health Inspector Arrived',
      color: 'bg-red-600',
      urgency: 'IMMEDIATE',
      prompt: `A health inspector just arrived unannounced at my restaurant. I need immediate step-by-step guidance on what to do RIGHT NOW. Provide:
1. First 60 seconds - what to do immediately
2. Documents to gather
3. What to say and not say
4. Tour preparation
5. Common violation areas to quickly check
6. How to handle if they find violations

Keep it actionable and focused on the next 15 minutes.`
    },
    {
      id: 'employee-illness',
      icon: AlertTriangle,
      title: 'Employee Vomited / Ill',
      color: 'bg-orange-600',
      urgency: 'HIGH',
      prompt: `An employee just vomited or is showing symptoms of illness at work. I need to make immediate decisions. Provide:
1. Immediate action in next 60 seconds
2. Exclude or restrict? (Big 6 decision tree)
3. When can they return to work?
4. Do I need to report this? To whom?
5. What if they've already handled food today?
6. How to document this properly

Give me clear yes/no decisions and immediate next steps.`
    },
    {
      id: 'foodborne-outbreak',
      icon: AlertTriangle,
      title: 'Suspected Foodborne Outbreak',
      color: 'bg-red-700',
      urgency: 'CRITICAL',
      prompt: `Multiple customers are reporting illness after eating at my restaurant. I think this is a foodborne outbreak. I need IMMEDIATE guidance:
1. What to do in the next 5 minutes
2. Who do I need to call? (Health department, insurance, etc.)
3. What information do I need to gather NOW?
4. Do I close the restaurant?
5. What foods do I hold/dispose of?
6. How to handle media/social media
7. Legal protection steps

This is urgent. Give me a clear action plan for the next hour.`
    },
    {
      id: 'power-outage',
      icon: Zap,
      title: 'Power Outage',
      color: 'bg-amber-600',
      urgency: 'HIGH',
      prompt: `We just lost power at the restaurant. Food safety is at risk. Tell me:
1. Immediate actions (first 5 minutes)
2. What foods are still safe? What must be thrown out?
3. How long do I have before TCS foods are unsafe?
4. Temperature monitoring strategy
5. Can I continue service? Under what conditions?
6. Insurance documentation steps
7. When power returns - what's safe to keep?

Time-sensitive guidance needed NOW.`
    },
    {
      id: 'sewage-backup',
      icon: AlertTriangle,
      title: 'Sewage Backup / Contamination',
      color: 'bg-purple-700',
      urgency: 'CRITICAL',
      prompt: `We have sewage backup or contamination in the restaurant. I need immediate crisis guidance:
1. Do I close immediately? (Yes/No + why)
2. Staff safety - who can stay, who must leave?
3. Contaminated areas - how far does this spread?
4. What must be thrown out?
5. Who to call? (Plumber, health dept, etc.)
6. Cleaning and sanitizing protocol
7. When can we reopen?

This is a health hazard. Give me immediate action steps.`
    },
    {
      id: 'fire-smoke',
      icon: AlertTriangle,
      title: 'Kitchen Fire / Smoke Damage',
      color: 'bg-red-800',
      urgency: 'CRITICAL',
      prompt: `We had a kitchen fire or significant smoke. Fire is out but now what? Tell me:
1. Is it safe to continue operations? Decision criteria
2. What food/equipment must be discarded?
3. Smoke contamination - how far does it spread?
4. Who needs to inspect before reopening?
5. Insurance documentation steps
6. Health department notification required?
7. Cleaning protocol before service

I need to make decisions NOW about continuing service.`
    },
    {
      id: 'refrigeration-failure',
      icon: Clock,
      title: 'Walk-in Cooler Failure',
      color: 'bg-blue-700',
      urgency: 'HIGH',
      prompt: `Walk-in cooler/freezer failed. Temperature rising. I need immediate guidance:
1. How long has it been down? (temperature indicators)
2. What's safe to keep? What must go?
3. Emergency cooling strategies NOW
4. Can I move food to other units safely?
5. Service impact - what menu items to 86?
6. Calling repair vs. rental unit
7. Financial documentation for insurance

Time-sensitive decisions needed to save food and money.`
    },
    {
      id: 'customer-complaint',
      icon: Phone,
      title: 'Customer Illness Complaint',
      color: 'bg-orange-700',
      urgency: 'HIGH',
      prompt: `Customer called saying they got sick from our food. I'm on the phone now. Tell me:
1. What to say right now (script)
2. What information to collect
3. What NOT to admit or promise
4. Do I report this? To whom?
5. Internal investigation steps
6. Documentation required
7. When to involve lawyer/insurance

I'm handling this call in real-time. Give me talking points.`
    }
  ];

  const handleScenarioSelect = async (scenario) => {
    setActiveScenario(scenario);
    setAiResponse('');
    setIsLoading(true);

    // Track Crisis Coach usage
    base44.entities.AnalyticsEvent.create({
      event_type: 'crisis_coach_used',
      metadata: { scenario_id: scenario.id, scenario_title: scenario.title }
    }).catch(e => console.error('Failed to track:', e));

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager emergency coach. A food service manager is experiencing a REAL emergency and needs immediate, actionable guidance.

SCENARIO: ${scenario.title}

${scenario.prompt}

CRITICAL: This is a REAL emergency happening NOW. Provide:
- Immediate numbered action steps
- Clear yes/no decisions
- Time-sensitive priorities
- Regulatory requirements
- Contact information (health dept, etc.)
- Legal protection advice

Format with clear headings and bullet points. Be specific and directive. This manager needs to act in the next 15 minutes.`
      });

      setAiResponse(response);
    } catch (error) {
      setAiResponse("I'm having trouble connecting. For immediate emergencies, contact your local health department or call 911 for safety emergencies.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomScenario = async () => {
    if (!customInput.trim() || isLoading) return;

    setActiveScenario({ title: 'Custom Emergency', color: 'bg-slate-700' });
    setAiResponse('');
    setIsLoading(true);

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager emergency coach. A food service manager is experiencing a REAL emergency and needs immediate, actionable guidance.

EMERGENCY SITUATION: ${customInput}

Provide immediate, step-by-step guidance:
1. First 60 seconds - immediate actions
2. Critical decisions needed NOW
3. Who to contact (specific agencies/people)
4. Regulatory/legal requirements
5. Documentation needed
6. Timeline for next steps

Be specific, directive, and time-focused. This is happening RIGHT NOW.`
      });

      setAiResponse(response);
      setCustomInput('');
    } catch (error) {
      setAiResponse("I'm having trouble connecting. For immediate emergencies, contact your local health department or call 911 for safety emergencies.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-red-600 border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Crisis Coach AI</h1>
              <p className="text-red-100">Real-time emergency guidance for active situations</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Emergency Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-900 border-4 border-red-400 p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-red-200 flex-shrink-0 animate-pulse" />
            <div className="text-red-100">
              <p className="font-bold text-lg mb-2">⚠️ For Active Emergencies Only</p>
              <p className="mb-2">
                This AI coach provides immediate guidance for <strong>real emergencies happening right now</strong>. 
                For practice scenarios, use <Link to={createPageUrl('Scenarios')} className="underline text-red-200 hover:text-white">Scenarios Training Mode</Link>.
              </p>
              <p className="text-sm text-red-200">
                <strong>Life-threatening emergencies:</strong> Call 911 first, then use this tool for food safety guidance.
              </p>
            </div>
          </div>
        </motion.div>

        {!activeScenario ? (
          <>
            {/* Common Emergency Scenarios */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Select Your Emergency</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {emergencyScenarios.map((scenario, index) => {
                  const Icon = scenario.icon;
                  return (
                    <motion.button
                      key={scenario.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleScenarioSelect(scenario)}
                      className={`${scenario.color} text-white border-4 border-black p-6 text-left hover:scale-105 transition-transform shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Icon className="w-8 h-8" />
                        <span className="bg-white text-black text-xs font-bold px-2 py-1 border-2 border-black">
                          {scenario.urgency}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{scenario.title}</h3>
                      <p className="text-white/80 text-sm">Click for immediate AI guidance</p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Custom Emergency Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-800 border-4 border-slate-600 p-6"
            >
              <h2 className="text-xl font-bold text-white mb-4">Different Emergency?</h2>
              <p className="text-slate-300 mb-4 text-sm">
                Describe your emergency in detail and get AI-powered guidance in seconds.
              </p>
              <div className="flex gap-3">
                <Textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Example: 'Employee cut their finger badly and blood got on food prep surfaces. What do I do?'"
                  className="flex-1 min-h-[100px] bg-slate-900 text-white border-2 border-slate-600"
                />
                <Button
                  onClick={handleCustomScenario}
                  disabled={!customInput.trim() || isLoading}
                  className="bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold px-8"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Active Scenario Response */}
              <div className="space-y-6">
                <div className={`${activeScenario.color} border-4 border-black p-6`}>
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">{activeScenario.title}</h2>
                    <Button
                      onClick={() => setActiveScenario(null)}
                      variant="outline"
                      className="bg-white hover:bg-gray-100 border-2 border-black font-bold"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Emergencies
                    </Button>
                  </div>
                </div>

                <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  {isLoading ? (
                    <div className="text-center py-12">
                      <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-slate-400" />
                      <p className="text-slate-600 font-medium">Analyzing situation and preparing guidance...</p>
                    </div>
                  ) : aiResponse ? (
                    <div className="prose prose-slate max-w-none">
                      <ReactMarkdown
                        components={{
                          h1: ({children}) => <h1 className="text-2xl font-bold text-slate-900 mb-4 border-b-2 border-slate-300 pb-2">{children}</h1>,
                          h2: ({children}) => <h2 className="text-xl font-bold text-slate-900 mb-3 mt-6">{children}</h2>,
                          h3: ({children}) => <h3 className="text-lg font-bold text-slate-800 mb-2 mt-4">{children}</h3>,
                          p: ({children}) => <p className="mb-3 text-slate-700 leading-relaxed">{children}</p>,
                          ul: ({children}) => <ul className="list-disc ml-6 space-y-2 mb-4">{children}</ul>,
                          ol: ({children}) => <ol className="list-decimal ml-6 space-y-2 mb-4">{children}</ol>,
                          li: ({children}) => <li className="text-slate-700">{children}</li>,
                          strong: ({children}) => <strong className="font-bold text-slate-900">{children}</strong>,
                          blockquote: ({children}) => <blockquote className="border-l-4 border-red-500 pl-4 italic text-slate-600 my-4">{children}</blockquote>
                        }}
                      >
                        {aiResponse}
                      </ReactMarkdown>
                    </div>
                  ) : null}
                </div>

                {/* Emergency Contacts */}
                <div className="bg-red-900 border-4 border-red-400 p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Emergency Contact Numbers</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
                    <div>
                      <p className="font-bold mb-1">Life-Threatening Emergency</p>
                      <p className="text-2xl font-bold">911</p>
                    </div>
                    <div>
                      <p className="font-bold mb-1">Poison Control</p>
                      <p className="text-2xl font-bold">1-800-222-1222</p>
                    </div>
                    <div>
                      <p className="font-bold mb-1 text-red-200">Local Health Department</p>
                      <p className="text-sm text-red-200">Contact your local health dept</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}