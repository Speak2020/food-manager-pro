import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Brain, MessageSquare, Zap, BookOpen, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AIAssistant() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [response, setResponse] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        navigate(createPageUrl('Landing'));
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleAsk = async () => {
    if (!message.trim() || isSending) return;
    
    setIsSending(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a helpful ServSafe Manager certification study assistant. Answer this question concisely and helpfully:\n\n${message}`,
        model: 'gemini_3_flash'
      });
      setResponse(result);
      setMessage('');
    } catch (error) {
      setResponse('Sorry, I encountered an error. Please try again.');
      console.error('AI error:', error);
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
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
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">AI Study Assistant</h1>
              <p className="text-sm text-slate-500">Get instant answers to your ServSafe questions</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 mb-6"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-purple-400 border-2 border-black flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-1">Quick Tips</h2>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>✓ Ask about food safety topics, temperature requirements, or regulations</li>
                <li>✓ Get explanations for concepts you're struggling with</li>
                <li>✓ Request practice scenarios and real-world examples</li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 border-2 border-slate-200 p-4 mb-6">
            <label className="block text-sm font-bold text-slate-800 mb-3">
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Ask a Question
            </label>
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                placeholder="What would you like to know about ServSafe?"
                disabled={isSending}
                className="border-2 border-black flex-1"
              />
              <Button
                onClick={handleAsk}
                disabled={isSending || !message.trim()}
                className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                {isSending ? '...' : 'Ask'}
              </Button>
            </div>
          </div>

          {response && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-sky-50 border-4 border-black p-4"
            >
              <div className="flex items-start gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-bold text-slate-800">AI Assistant Response:</p>
              </div>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{response}</p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6"
        >
          <div className="flex items-start gap-3 mb-4">
            <BookOpen className="w-5 h-5 text-[#5B21B6] flex-shrink-0 mt-1" />
            <h3 className="text-lg font-bold text-slate-800">Study Tips</h3>
          </div>
          <div className="space-y-3 text-sm text-slate-700">
            <p>• Use the AI assistant to clarify difficult concepts from lessons</p>
            <p>• Ask for practice scenarios relevant to your weak areas</p>
            <p>• Request memory tricks and mnemonics for complex topics</p>
            <p>• Combine AI answers with your flashcards for better retention</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}