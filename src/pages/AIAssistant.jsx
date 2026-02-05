import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Sparkles, BookOpen, Brain, TrendingDown, MessageCircle,
  Loader2, Copy, Check, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { curriculumData } from '@/components/curriculum/curriculumData';
import ReactMarkdown from 'react-markdown';
import ChatInterface from '@/components/chat/ChatInterface';

const DAILY_QUERY_LIMIT = 50;

export default function AIAssistant() {
  const [activeMode, setActiveMode] = useState('chat');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dailyQueries, setDailyQueries] = useState(0);
  const [limitReached, setLimitReached] = useState(false);

  useEffect(() => {
    checkDailyLimit();
  }, []);

  const checkDailyLimit = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const events = await base44.entities.AnalyticsEvent.list();
      const todayQueries = events.filter(e => 
        e.event_type === 'ai_query' && 
        e.created_date.split('T')[0] === today
      ).length;
      setDailyQueries(todayQueries);
      setLimitReached(todayQueries >= DAILY_QUERY_LIMIT);
    } catch (e) {
      console.error('Failed to check daily limit:', e);
    }
  };

  const trackQuery = async () => {
    await base44.entities.AnalyticsEvent.create({
      event_type: 'ai_query',
      metadata: { source: 'ai_assistant' }
    });
    const newCount = dailyQueries + 1;
    setDailyQueries(newCount);
    if (newCount >= DAILY_QUERY_LIMIT) {
      setLimitReached(true);
    }
  };

  const { data: quizScores = [] } = useQuery({
    queryKey: ['quizScores'],
    queryFn: () => base44.entities.QuizScore.list()
  });

  const { data: practiceExams = [] } = useQuery({
    queryKey: ['practiceExams'],
    queryFn: () => base44.entities.PracticeExam.list()
  });

  const { data: studyProgress = [] } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: () => base44.entities.StudyProgress.list()
  });

  const getWeakTopics = () => {
    const weekScores = {};
    quizScores.forEach(q => {
      if (!weekScores[q.week_number] || weekScores[q.week_number] > q.score) {
        weekScores[q.week_number] = q.score;
      }
    });

    const weakWeeks = Object.entries(weekScores)
      .filter(([_, score]) => score < 75)
      .map(([week]) => parseInt(week));

    return weakWeeks.map(weekNum => {
      const week = curriculumData.find(w => w.week === weekNum);
      return week ? { week: weekNum, title: week.title } : null;
    }).filter(Boolean);
  };

  const generateStudyNotes = async () => {
    if (!input.trim() || limitReached) return;
    
    setIsGenerating(true);
    setOutput('');
    
    try {
      await trackQuery();

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager Certification study assistant with access to the official FDA Food Code 2022. Create comprehensive, well-organized study notes from this lesson content. Format with clear headings, bullet points, and key takeaways.

You have access to the complete FDA Food Code 2022 (92 pages) which is the official source material for ServSafe certification. Reference specific sections when relevant.

IMPORTANT: Only use information from the provided lesson content and FDA Food Code. Do not include information from other sources.

Lesson Content:
${input}

Create study notes that:
- Highlight the most critical information
- Use clear formatting with headers and bullets
- Include key terms and definitions
- Reference FDA Food Code sections when applicable
- Add memory aids where helpful
- End with 3-5 key takeaways`,
        add_context_from_internet: false
      });
      
      setOutput(result);
    } catch (e) {
      setOutput('Error generating notes. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const summarizeConcept = async () => {
    if (!input.trim() || limitReached) return;
    
    setIsGenerating(true);
    setOutput('');
    
    try {
      await trackQuery();

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager Certification study assistant with access to the official FDA Food Code 2022 (92 pages). Summarize this food safety concept in a clear, concise way that's easy to remember for the exam.

IMPORTANT: Only provide information based on ServSafe curriculum and FDA Food Code. Do not include information from other sources.

Concept:
${input}

Provide:
- A 2-3 sentence summary
- Why it matters for food safety
- Reference relevant FDA Food Code chapter/section if applicable
- A simple memory trick or acronym if applicable
- Related exam topics`,
        add_context_from_internet: false
      });
      
      setOutput(result);
    } catch (e) {
      setOutput('Error generating summary. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generatePersonalizedFlashcards = async () => {
    if (limitReached) return;

    const weakTopics = getWeakTopics();
    
    if (weakTopics.length === 0) {
      setOutput('Great job! No weak areas detected. You\'re performing well across all topics!');
      return;
    }

    setIsGenerating(true);
    setOutput('');
    
    try {
      await trackQuery();

      const topicsText = weakTopics.map(t => `Week ${t.week}: ${t.title}`).join('\n');
      
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager Certification study assistant with access to the official FDA Food Code 2022. Based on the user's weak performance in these topics, generate 10 targeted flashcards to help them improve.

IMPORTANT: Only create flashcards based on ServSafe curriculum content. Do not include information from other sources.

Weak Topics:
${topicsText}

For each flashcard, provide:
- Front: A clear question or term
- Back: A concise, accurate answer with key details
- Reference FDA Food Code sections where applicable

Format each as:
**Q: [Question]**
A: [Answer]

Focus on the most critical exam-relevant information for these topics.`,
        add_context_from_internet: false
      });
      
      setOutput(result);
    } catch (e) {
      setOutput('Error generating flashcards. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">AI Study Assistant</h1>
              <p className="text-sm text-slate-500">Personalized study materials powered by AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Limit Warning */}
        {limitReached && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-amber-50 border-4 border-amber-400 p-6"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-amber-900 mb-2 text-lg">Daily Limit Reached</h3>
                <p className="text-sm text-amber-800 mb-2">
                  You've used all {DAILY_QUERY_LIMIT} AI queries for today. Your limit will reset tomorrow at midnight.
                </p>
                <p className="text-sm text-amber-800">
                  In the meantime, continue studying with practice exams, flashcards, and resources!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Query Counter */}
        {!limitReached && dailyQueries > 0 && (
          <div className="mb-4 text-center">
            <p className="text-sm text-slate-600">
              {DAILY_QUERY_LIMIT - dailyQueries} AI queries remaining today
            </p>
          </div>
        )}

        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-8 text-white relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80" 
              alt="AI Assistant"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Your Personal AI Study Partner</h2>
            <p className="text-[#ddd6fe]">Get instant help, personalized study materials, and targeted practice for weak areas</p>
          </div>
        </motion.div>

        <Tabs value={activeMode} onValueChange={setActiveMode}>
          <TabsList className="w-full justify-start mb-6 bg-white p-1 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <TabsTrigger 
              value="chat" 
              className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Study Buddy
            </TabsTrigger>
            <TabsTrigger 
              value="notes" 
              className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Study Notes
            </TabsTrigger>
            <TabsTrigger 
              value="summarize" 
              className="data-[state=active]:bg-sky-400 data-[state=active]:text-black border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <Brain className="w-4 h-4 mr-2" />
              Summarize
            </TabsTrigger>
            <TabsTrigger 
              value="flashcards" 
              className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <TrendingDown className="w-4 h-4 mr-2" />
              Weak Topics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat">
            <ChatInterface agentName="study_buddy" />
          </TabsContent>

          <TabsContent value="notes">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <img 
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80" 
                    alt="Study notes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="font-bold text-lg mb-4 relative z-10">Paste Lesson Content</h2>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste any lesson content here, and I'll create organized study notes for you..."
                  className="min-h-[300px] border-2 border-black mb-4"
                />
                <Button
                  onClick={generateStudyNotes}
                  disabled={isGenerating || !input.trim() || limitReached}
                  className="w-full bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Study Notes
                    </>
                  )}
                </Button>
              </div>

              <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-lg">Your Study Notes</h2>
                  {output && (
                    <Button
                      onClick={handleCopy}
                      size="sm"
                      variant="outline"
                      className="border-2 border-black"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  )}
                </div>
                <div className="min-h-[300px] max-h-[500px] overflow-y-auto prose prose-sm max-w-none">
                  {isGenerating ? (
                    <div className="flex items-center justify-center h-[300px]">
                      <Loader2 className="w-8 h-8 animate-spin text-[#2E0854]" />
                    </div>
                  ) : output ? (
                    <ReactMarkdown>{output}</ReactMarkdown>
                  ) : (
                    <p className="text-slate-400 italic">Your generated notes will appear here...</p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="summarize">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80" 
                    alt="Brain thinking"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="font-bold text-lg mb-4 relative z-10">Enter Food Safety Concept</h2>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter a food safety concept or topic you want summarized (e.g., 'Two-stage cooling process', 'Big 6 pathogens', 'HACCP principles')..."
                  className="min-h-[200px] border-2 border-black mb-4"
                />
                <Button
                  onClick={summarizeConcept}
                  disabled={isGenerating || !input.trim() || limitReached}
                  className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Summarize Concept
                    </>
                  )}
                </Button>
              </div>

              <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-lg">Summary</h2>
                  {output && (
                    <Button
                      onClick={handleCopy}
                      size="sm"
                      variant="outline"
                      className="border-2 border-black"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  )}
                </div>
                <div className="min-h-[200px] max-h-[500px] overflow-y-auto prose prose-sm max-w-none">
                  {isGenerating ? (
                    <div className="flex items-center justify-center h-[200px]">
                      <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
                    </div>
                  ) : output ? (
                    <ReactMarkdown>{output}</ReactMarkdown>
                  ) : (
                    <p className="text-slate-400 italic">Your summary will appear here...</p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="flashcards">
            <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 opacity-10">
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80" 
                  alt="Flashcards"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="font-bold text-lg mb-4 relative z-10">Personalized Flashcards</h2>
              <p className="text-slate-600 mb-6">
                Based on your quiz scores and practice exams, I'll generate custom flashcards for topics where you need more practice.
              </p>
              
              {getWeakTopics().length > 0 && (
                <div className="mb-6 p-4 bg-amber-50 border-2 border-amber-300">
                  <h3 className="font-bold mb-2">Areas for Improvement:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {getWeakTopics().map(topic => (
                      <li key={topic.week} className="text-sm">
                        Week {topic.week}: {topic.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                onClick={generatePersonalizedFlashcards}
                disabled={isGenerating || limitReached}
                className="w-full bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Flashcards...
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-4 h-4 mr-2" />
                    Generate Personalized Flashcards
                  </>
                )}
              </Button>
            </div>

            {output && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-lg">Your Custom Flashcards</h2>
                  <Button
                    onClick={handleCopy}
                    size="sm"
                    variant="outline"
                    className="border-2 border-black"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}