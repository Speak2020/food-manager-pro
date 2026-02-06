import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Send, Loader2, Bot, User, Sparkles, BookOpen, Lightbulb, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { base44 } from '@/api/base44Client';
import { curriculumData } from '@/components/curriculum/curriculumData';
import ReactMarkdown from 'react-markdown';

const DAILY_QUERY_LIMIT = 25;

export default function AITutor() {
  const [user, setUser] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "👋 Hi! I'm Food Safety Mentor, your personal AI tutor. I'm here to help you understand food safety concepts, answer questions about the curriculum, and guide you through difficult topics. What would you like to learn about today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dailyQueries, setDailyQueries] = useState(0);
  const [limitReached, setLimitReached] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "Explain the temperature danger zone",
    "What are the Big 6 pathogens?",
    "How do I properly cool hot foods?",
    "What's the difference between cleaning and sanitizing?",
    "Explain cross-contamination with examples"
  ];

  const handleSend = async () => {
    if (!input.trim() || isLoading || limitReached) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Track query first and update limit immediately to prevent race condition
      const newQueryCount = dailyQueries + 1;
      setDailyQueries(newQueryCount);
      if (newQueryCount >= DAILY_QUERY_LIMIT) {
        setLimitReached(true);
      }
      
      await base44.entities.AnalyticsEvent.create({
        event_type: 'ai_query',
        metadata: { source: 'ai_tutor' }
      });

      // Build context from curriculum
      const curriculumContext = curriculumData.map(week => 
        `Week ${week.week}: ${week.title}\n${week.topics.map(t => `- ${t.title}`).join('\n')}`
      ).join('\n\n');

      const conversationHistory = messages.slice(-6).map(m => 
        `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`
      ).join('\n');

      const prompt = `You are an expert ServSafe Manager Certification tutor. Your role is to:
- Explain food safety concepts clearly and accurately
- Provide real-world examples from restaurant operations
- Break down complex topics into simple, memorable points
- Reference specific FDA Food Code sections when relevant
- Use analogies and mnemonics to aid learning
- Be encouraging and patient
- ONLY answer questions about food safety and ServSafe certification topics
- If asked about topics outside food safety, politely redirect to food safety education

Curriculum Overview:
${curriculumContext}

Conversation History:
${conversationHistory}

Student Question: ${userMessage}

Provide a clear, educational response that helps the student understand this topic. Use examples, bullet points, and practical applications. Keep responses concise but thorough (200-300 words).`;

      const response = await base44.integrations.Core.InvokeLLM({ prompt });
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I apologize, but I'm having trouble responding right now. Please try again in a moment." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedQuestion = (question) => {
    setInput(question);
    textareaRef.current?.focus();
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
          <div className="max-w-5xl mx-auto px-4 py-4">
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
              Unlock 24/7 AI Tutor Access
            </h1>
            
            <p className="text-lg text-slate-600 mb-6">
              The AI Tutor is a <strong>premium feature</strong> available with Lifetime Premium or Monthly plans. Get instant answers to any food safety question, personalized explanations, and study 2x faster.
            </p>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 p-6 mb-6 text-left">
              <h3 className="font-bold text-slate-800 mb-3 text-lg">What you'll get:</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>25 AI questions per day (worth $300+ in tutoring)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Instant, personalized explanations 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Real-world examples tailored to your questions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Study 2x faster than with basic materials alone</span>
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
    <div className="min-h-screen bg-sky-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Food Safety Mentor</h1>
              <p className="text-sm text-slate-500">Your personal AI tutor for ServSafe success</p>
            </div>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 py-6">
          {/* Limit Warning */}
          {limitReached && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-amber-50 border-4 border-amber-400 p-4"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-900 mb-1">Daily Limit Reached</h3>
                  <p className="text-sm text-amber-800">
                    You've used all {DAILY_QUERY_LIMIT} AI queries for today. Your limit will reset tomorrow. 
                    In the meantime, explore the study materials, practice exams, and flashcards!
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Query Counter */}
          {!limitReached && dailyQueries > 0 && (
            <div className="mb-4 text-center">
              <p className="text-xs text-slate-500">
                {DAILY_QUERY_LIMIT - dailyQueries} AI queries remaining today
              </p>
            </div>
          )}

          <div className="space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div className={`max-w-[80%] ${
                  message.role === 'user' 
                    ? 'bg-slate-800 text-white border-2 border-black' 
                    : 'bg-white border-2 border-black'
                } p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}>
                  {message.role === 'user' ? (
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  ) : (
                    <ReactMarkdown 
                      className="prose prose-sm max-w-none"
                      components={{
                        p: ({children}) => <p className="mb-3 last:mb-0 leading-relaxed text-slate-700">{children}</p>,
                        ul: ({children}) => <ul className="list-disc ml-4 mb-3 space-y-1 text-slate-700">{children}</ul>,
                        ol: ({children}) => <ol className="list-decimal ml-4 mb-3 space-y-1 text-slate-700">{children}</ol>,
                        li: ({children}) => <li className="leading-relaxed">{children}</li>,
                        strong: ({children}) => <strong className="font-bold text-slate-900">{children}</strong>,
                        code: ({children}) => <code className="bg-slate-100 px-1 py-0.5 rounded text-sm text-slate-800">{children}</code>,
                        h3: ({children}) => <h3 className="font-bold text-slate-900 mb-2 mt-3 first:mt-0">{children}</h3>
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  )}
                </div>

                {message.role === 'user' && (
                  <div className="w-10 h-10 bg-sky-400 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
                    <User className="w-5 h-5 text-black" />
                  </div>
                )}
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white border-2 border-black p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-[#2E0854]" />
                    <span className="text-sm text-slate-600">Thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-[#2E0854]" />
                <p className="text-sm font-bold text-slate-700">Suggested Questions:</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-left p-3 bg-white border-2 border-slate-300 hover:border-[#2E0854] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all text-sm text-slate-700"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t-4 border-black bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about food safety..."
              disabled={isLoading}
              className="flex-1 min-h-[60px] max-h-[200px] border-2 border-black resize-none focus:ring-0 focus:border-[#2E0854]"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading || limitReached}
              className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] font-bold px-6 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            💡 Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}