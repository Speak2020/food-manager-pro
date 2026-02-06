import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Sparkles, BookOpen, Brain, TrendingDown, MessageCircle,
  Loader2, Copy, Check, AlertCircle, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { curriculumData } from '@/components/curriculum/curriculumData';
import ReactMarkdown from 'react-markdown';
import ChatInterface from '@/components/chat/ChatInterface';
import SpacedRepetitionReview from '@/components/study/SpacedRepetitionReview';

const DAILY_QUERY_LIMIT = 25;

export default function AIAssistant() {
  const [user, setUser] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [activeMode, setActiveMode] = useState('chat');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dailyQueries, setDailyQueries] = useState(0);
  const [limitReached, setLimitReached] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        console.error('Error fetching user:', e);
      } finally {
        setIsLoadingUser(false);
      }
    };
    fetchUser();
    checkDailyLimit();
  }, []);

  const checkDailyLimit = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const events = await base44.entities.AnalyticsEvent.list();
      const todayQueries = events.filter(e => 
        e.event_type === 'ai_query' && 
        e.created_date?.split('T')[0] === today &&
        e.created_by === user?.email
      ).length;
      setDailyQueries(todayQueries);
      setLimitReached(todayQueries >= DAILY_QUERY_LIMIT);
    } catch (e) {
      console.error('Failed to check daily limit:', e);
    }
  };

  const trackQuery = async () => {
    // Update limit first to prevent race condition
    const newCount = dailyQueries + 1;
    setDailyQueries(newCount);
    if (newCount >= DAILY_QUERY_LIMIT) {
      setLimitReached(true);
    }
    
    await base44.entities.AnalyticsEvent.create({
      event_type: 'ai_query',
      metadata: { source: 'ai_assistant' }
    });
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

  // Enhanced analysis of weak topics with sub-topic breakdown
  const getDetailedWeakAreas = () => {
    const weekScores = {};
    quizScores.forEach(q => {
      if (!weekScores[q.week_number]) {
        weekScores[q.week_number] = [];
      }
      weekScores[q.week_number].push({
        score: q.score,
        metadata: q.metadata || {}
      });
    });

    const weakWeeks = Object.entries(weekScores)
      .filter(([_, scores]) => {
        const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
        return avgScore < 75;
      })
      .map(([week, scores]) => {
        const weekNum = parseInt(week);
        const weekData = curriculumData.find(w => w.week === weekNum);
        const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
        
        // Identify specific subtopics based on lessons completed in that week
        const weekLessons = weekData?.topics || [];
        const completedLessons = studyProgress
          .filter(p => weekLessons.some(l => l.id === p.lesson_id))
          .map(p => {
            const lesson = weekLessons.find(l => l.id === p.lesson_id);
            return lesson ? lesson.title : null;
          })
          .filter(Boolean);

        return {
          week: weekNum,
          title: weekData?.title || `Week ${weekNum}`,
          avgScore: Math.round(avgScore),
          attempts: scores.length,
          subtopics: weekLessons.map(l => l.title),
          completedSubtopics: completedLessons,
          strugglingOn: weekLessons.filter(
            l => !completedLessons.includes(l.title)
          ).map(l => l.title)
        };
      });

    return weakWeeks;
  };

  const getWeakTopics = () => {
    return getDetailedWeakAreas().map(area => ({
      week: area.week,
      title: area.title
    }));
  };

  // Generate personalized study insights
  const generateStudyInsights = () => {
    const detailedAreas = getDetailedWeakAreas();
    const completedLessons = studyProgress.filter(p => p.completed).length;
    const totalLessons = curriculumData.reduce((sum, week) => sum + week.topics.length, 0);
    const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    let insights = [];

    if (detailedAreas.length > 0) {
      // Find the weakest area
      const weakestArea = detailedAreas.reduce((prev, curr) => 
        prev.avgScore < curr.avgScore ? prev : curr
      );

      insights.push({
        type: 'priority',
        message: `Focus on Week ${weakestArea.week}: ${weakestArea.title} (avg ${weakestArea.avgScore}%)`,
        details: weakestArea.strugglingOn.length > 0 
          ? `Specifically review: ${weakestArea.strugglingOn.slice(0, 2).join(', ')}`
          : `Review all subtopics in this week`
      });
    }

    // Check for incomplete lessons in weak areas
    detailedAreas.forEach(area => {
      if (area.strugglingOn.length > 0) {
        insights.push({
          type: 'action',
          message: `Complete missing lessons in Week ${area.week}`,
          details: area.strugglingOn.join(', ')
        });
      }
    });

    // Check exam readiness
    const passedExams = practiceExams.filter(e => e.passed).length;
    if (overallProgress > 70 && passedExams === 0) {
      insights.push({
        type: 'suggestion',
        message: 'You\'re ready for practice exams!',
        details: 'Test your knowledge with full-length practice tests'
      });
    }

    return insights;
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

    const detailedAreas = getDetailedWeakAreas();
    
    if (detailedAreas.length === 0) {
      setOutput('Great job! No weak areas detected. You\'re performing well across all topics!');
      return;
    }

    setIsGenerating(true);
    setOutput('');
    
    try {
      await trackQuery();

      // Build detailed context about weak areas with subtopics
      const detailedContext = detailedAreas.map(area => {
        let context = `Week ${area.week}: ${area.title} (Average Score: ${area.avgScore}%, ${area.attempts} attempt(s))`;
        
        if (area.strugglingOn.length > 0) {
          context += `\n  Incomplete/Struggling Subtopics: ${area.strugglingOn.join(', ')}`;
        } else if (area.completedSubtopics.length > 0) {
          context += `\n  Needs Review: ${area.completedSubtopics.slice(0, 3).join(', ')}`;
        }
        
        return context;
      }).join('\n\n');
      
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a ServSafe Manager Certification study assistant with access to the official FDA Food Code 2022. Based on the user's detailed performance analysis, generate 10 highly targeted flashcards to address their specific weak areas.

IMPORTANT: Only create flashcards based on ServSafe curriculum content. Do not include information from other sources.

Detailed Weak Areas Analysis:
${detailedContext}

Instructions:
1. Prioritize the LOWEST scoring weeks and incomplete subtopics
2. Focus flashcards on the specific subtopics where the user struggles
3. Create questions that test understanding, not just memorization
4. Include practical application scenarios when relevant
5. Reference FDA Food Code sections where applicable

For each flashcard, provide:
- Front: A clear, specific question or scenario related to their weak subtopics
- Back: A concise, accurate answer with key details and context

Format each as:
**Q: [Question]**
A: [Answer]

Generate flashcards that directly address the user's specific knowledge gaps.`,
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

  // Check if user has premium access
  const hasPremiumAccess = () => {
    if (!user) return false;
    
    // Grant access to admins for testing
    if (user.role === 'admin') return true;
    
    const status = user.subscription_status || user.data?.subscription_status;
    const plan = user.subscription_plan || user.data?.subscription_plan;
    
    // Premium users: lifetime premium, monthly subscribers, or active trial
    return (
      (status === 'active' && plan === 'lifetime') ||
      (status === 'active' && plan === 'monthly') ||
      status === 'trial'
    );
  };

  if (isLoadingUser) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show upgrade prompt for basic users
  if (!hasPremiumAccess()) {
    return (
      <div className="min-h-screen bg-sky-100">
        <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Link 
              to={createPageUrl('Home')}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 border-4 border-black mx-auto mb-6 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-slate-800 mb-4">
              Unlock AI Study Assistant
            </h1>
            
            <p className="text-lg text-slate-600 mb-6">
              The AI Study Assistant is a <strong>premium feature</strong> that creates personalized study materials, flashcards, and summaries based on your weak areas. Study smarter with AI-powered insights.
            </p>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 p-6 mb-6 text-left">
              <h3 className="font-bold text-slate-800 mb-3 text-lg">What you'll get:</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Personalized flashcards targeting your weak areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>AI-generated study notes from lesson content</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Concept summaries with memory tricks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Spaced repetition review system</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl('Pricing')}>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Upgrade to Premium - $47
                </Button>
              </Link>
              <Link to={createPageUrl('Home')}>
                <Button variant="outline" className="border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold px-8 py-6">
                  Back to Dashboard
                </Button>
              </Link>
            </div>

            <p className="text-sm text-slate-500 mt-6">
              Already have Premium? <Link to={createPageUrl('Profile')} className="text-[#2E0854] font-bold underline">Check your subscription status</Link>
            </p>
          </motion.div>
        </div>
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
            <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Study Spark</h1>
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
            <h2 className="text-2xl font-bold mb-2">Study Spark - Your AI Study Partner</h2>
            <p className="text-[#ddd6fe]">Get instant help, personalized study materials, and targeted practice for weak areas</p>
          </div>
        </motion.div>

        <Tabs value={activeMode} onValueChange={setActiveMode}>
          <TabsList className="w-full justify-start mb-6 bg-white p-1 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-wrap">
            <TabsTrigger 
              value="chat" 
              className="data-[state=active]:bg-[#2E0854] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Study Buddy
            </TabsTrigger>
            <TabsTrigger 
              value="srs" 
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold"
            >
              <Zap className="w-4 h-4 mr-2" />
              Daily Review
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

          <TabsContent value="srs">
            <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-500 border-4 border-black p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-xl font-bold mb-2">🧠 Spaced Repetition Review</h2>
              <p className="text-sm text-white/90">
                Science-backed learning: Review cards at optimal intervals to maximize long-term retention. 
                Cards you get wrong will appear more frequently, while mastered cards appear less often.
              </p>
            </div>
            <SpacedRepetitionReview />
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
            {/* Study Insights Section */}
            {generateStudyInsights().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6"
              >
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Personalized Study Insights
                </h3>
                <div className="space-y-3">
                  {generateStudyInsights().map((insight, idx) => (
                    <div 
                      key={idx}
                      className={`p-3 border-2 border-black ${
                        insight.type === 'priority' ? 'bg-red-400' :
                        insight.type === 'action' ? 'bg-amber-400' :
                        'bg-sky-400'
                      }`}
                    >
                      <p className="font-bold text-black text-sm">{insight.message}</p>
                      {insight.details && (
                        <p className="text-xs text-black/80 mt-1">{insight.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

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
                Based on your detailed performance analysis, I'll generate custom flashcards targeting your specific weak subtopics.
              </p>
              
              {getDetailedWeakAreas().length > 0 && (
                <div className="mb-6 space-y-4">
                  <h3 className="font-bold text-sm">Detailed Weak Areas Analysis:</h3>
                  {getDetailedWeakAreas().map(area => (
                    <div key={area.week} className="p-4 bg-slate-50 border-2 border-slate-300">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-sm">Week {area.week}: {area.title}</h4>
                        <span className={`text-xs font-bold px-2 py-1 ${
                          area.avgScore < 60 ? 'bg-red-400' : 
                          area.avgScore < 75 ? 'bg-amber-400' : 'bg-green-400'
                        } border border-black`}>
                          {area.avgScore}% avg
                        </span>
                      </div>
                      {area.strugglingOn.length > 0 && (
                        <div className="mt-2">
                          <p className="text-xs text-red-700 font-semibold mb-1">Incomplete Lessons:</p>
                          <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                            {area.strugglingOn.map((subtopic, idx) => (
                              <li key={idx}>{subtopic}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {area.completedSubtopics.length > 0 && area.strugglingOn.length === 0 && (
                        <div className="mt-2">
                          <p className="text-xs text-amber-700 font-semibold mb-1">Needs Review:</p>
                          <p className="text-xs text-slate-600">{area.completedSubtopics.join(', ')}</p>
                        </div>
                      )}
                      <p className="text-xs text-slate-500 mt-2">{area.attempts} quiz attempt(s)</p>
                    </div>
                  ))}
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