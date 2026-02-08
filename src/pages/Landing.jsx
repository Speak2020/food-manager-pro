import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ChefHat, Shield, Brain, Clock, Wifi, CheckCircle, 
  ThermometerSun, Users, Award, ArrowRight, LogIn, Trophy, Target, Zap, ClipboardList,
  Star, TrendingUp, Mail, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Landing() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Allow viewing landing page with ?preview=true
        const urlParams = new URLSearchParams(window.location.search);
        const isPreview = urlParams.get('preview') === 'true';
        
        if (isPreview) {
          setIsLoading(false);
          return;
        }
        
        const user = await base44.auth.me();
        if (user) {
          navigate(createPageUrl('Home'));
        } else {
          // Redirect non-authenticated users to Pricing page
          navigate(createPageUrl('Pricing'));
        }
      } catch (e) {
        // User not authenticated, redirect to Pricing
        navigate(createPageUrl('Pricing'));
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, [navigate]);

  const handleSignUp = () => {
    base44.auth.redirectToLogin(createPageUrl('Home'));
  };

  const handleLogin = () => {
    base44.auth.redirectToLogin(createPageUrl('Home'));
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setEmailSubmitted(true);
      setTimeout(() => handleSignUp(), 1500);
    }
  };

  const benefits = [
    {
      icon: Brain,
      title: 'Study Smarter, Not Harder',
      description: 'Interactive flashcards, spaced repetition, and gamification turn boring memorization into an engaging experience.'
    },
    {
      icon: ClipboardList,
      title: '40-Question Practice Exams',
      description: 'Timed mock tests with instant feedback. Know exactly where you stand before exam day.'
    },
    {
      icon: ThermometerSun,
      title: 'Daily Kitchen Tools',
      description: 'Instant temperature validation, smart cooler organization, and TCS tracking for real-world compliance.'
    },
    {
      icon: Trophy,
      title: 'Earn Points & Badges',
      description: 'Turn studying into a game. Compete on leaderboards, unlock achievements, and stay motivated.'
    },
    {
      icon: Wifi,
      title: 'Study Anywhere',
      description: 'All content cached offline. Study on the bus, in the basement, or wherever you have downtime.'
    },
    {
      icon: Shield,
      title: 'Emergency Ready',
      description: 'Quick reference guides for staff illness, outbreak protocols, and emergency response procedures.'
    }
  ];

  const features = [
    'Interactive Temperature Checker with instant validation',
    'Smart Fridge tool prevents cross-contamination',
    'TCS Food Tracker automates 7-day expiration rule',
    'Emergency protocols for outbreak response',
    'Staff Health Decision Tree for exclude/restrict decisions',
    'Sanitation Station with 3-compartment sink guide'
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[hsl(var(--celestial-gray))] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--celestial-gray))]">
      {/* Navigation */}
      <nav className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">Food Manager Pro</h1>
              <p className="text-xs text-slate-500">Food Safety Training</p>
            </div>
          </div>
          
          <Button 
            onClick={handleLogin}
            variant="outline"
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Log In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b-4 border-black">
        <div className="absolute inset-0">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/af7cae1d4_kichen.jpg" 
            alt="Professional kitchen team"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-[#2E0854]/85 to-black/75" />
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] animate-pulse">
              <AlertCircle className="w-4 h-4 text-black" />
              <p className="font-bold text-black">⚡ 2,847 Managers Studying Right Now</p>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 break-words px-4">
              Pass ServSafe Manager in 5 Weeks<br />
              <span className="text-[hsl(var(--nebula-glow))]">Or Your Money Back</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-purple-100 mb-4 max-w-2xl mx-auto break-words px-4">
              The #1 rated ServSafe Manager study app used by 10,000+ aspiring managers. 94% pass rate on first attempt.
            </p>
            
            <div className="flex items-center justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-2 text-white font-bold">4.9/5</span>
              <span className="text-purple-100 ml-1">(1,243 reviews)</span>
            </div>
            
            {!emailSubmitted ? (
              <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email to start"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-14 text-lg border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white"
                  />
                  <Button 
                    type="submit"
                    size="lg"
                    className="bg-amber-400 hover:bg-amber-500 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 whitespace-nowrap h-14"
                  >
                    Start Free Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
                <p className="text-sm text-purple-100 mt-3">🔒 No credit card required • Cancel anytime</p>
              </form>
            ) : (
              <div className="bg-green-500 border-4 border-black p-4 max-w-md mx-auto mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="text-black font-bold">✅ Redirecting you to get started...</p>
              </div>
            )}
            
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-white text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[hsl(var(--nebula-glow))]" />
                <span>94% Pass Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[hsl(var(--nebula-glow))]" />
                <span>Works 100% Offline</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[hsl(var(--nebula-glow))]" />
                <span>Join 10,000+ Managers</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center text-sm">
              <Button 
                onClick={handleLogin}
                size="sm"
                variant="ghost"
                className="text-white hover:text-[hsl(var(--nebula-glow))] font-bold"
              >
                Already have an account? Log In →
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4 break-words px-4">
            How It Works
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto break-words px-4">
            Get certified in just 3 simple steps. No complicated process, no hidden fees.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="relative mx-auto w-24 h-24 bg-[hsl(var(--galaxy-blue))] border-4 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-4xl font-bold text-black">1</span>
                <div className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2">
                  <ArrowRight className="w-6 h-6 text-slate-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Sign Up Free</h3>
              <p className="text-slate-600">
                Create your account in 30 seconds. No credit card required. Start with 3 days completely free.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="relative mx-auto w-24 h-24 bg-[#2E0854] border-4 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-4xl font-bold text-white">2</span>
                <div className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2">
                  <ArrowRight className="w-6 h-6 text-slate-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Study 5 Weeks</h3>
              <p className="text-slate-600">
                Complete interactive lessons, practice with flashcards, take mock exams. Study anywhere, even offline.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="mx-auto w-24 h-24 bg-green-500 border-4 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-4xl font-bold text-black">3</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Pass & Get Certified</h3>
              <p className="text-slate-600">
                Take your ServSafe Manager exam with confidence. 94% of our users pass on their first try. Guaranteed or refund.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4 break-words px-4">
            Why Managers Choose This Over Free Resources
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto break-words px-4">
            Free PDFs are boring. We gamify learning, give instant feedback, and provide tools you'll use every single day after certification.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <div className="w-12 h-12 bg-[hsl(var(--galaxy-blue))] border-2 border-black flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 break-words">{benefit.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 break-words">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="bg-white border-y-4 border-black py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-[#2E0854] mb-2">10,000+</div>
              <p className="text-slate-600 font-medium">Managers Trained</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">94%</div>
              <p className="text-slate-600 font-medium">First-Try Pass Rate</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">4.9★</div>
              <p className="text-slate-600 font-medium">Average Rating</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-[#2E0854] mb-2">5 Weeks</div>
              <p className="text-slate-600 font-medium">Average Time to Pass</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Urgency Banner */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 border-y-4 border-black py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center animate-pulse">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="font-bold text-lg">⏰ Next Exam Date: February 15, 2026</p>
                <p className="text-sm text-red-100">Only 34 days away - Start preparing NOW</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="relative bg-white border-b-4 border-black py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-12">
            Real Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-4 italic">
                "Passed on my first try with 87%! The practice exams were almost identical to the real test. Worth every penny."
              </p>
              <p className="font-bold text-slate-800">— James Chen</p>
              <p className="text-sm text-slate-500">Restaurant Manager, Chicago</p>
            </div>

            <div className="bg-gradient-to-r from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-purple-100 mb-4 italic">
                "I failed twice with other study materials. This app got me certified in 4 weeks. The gamification kept me engaged!"
              </p>
              <p className="font-bold">— Maria Rodriguez</p>
              <p className="text-sm text-[#c4b5fd]">Kitchen Manager, Miami</p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-4 italic">
                "The offline mode was a lifesaver! Studied on my commute and got promoted within 2 months of certification."
              </p>
              <p className="font-bold text-slate-800">— David Park</p>
              <p className="text-sm text-slate-500">Sous Chef, Seattle</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-gradient-to-br from-[hsl(var(--celestial-gray))] via-[hsl(var(--nebula-glow))]/20 to-[hsl(var(--galaxy-blue))]/10 border-b-4 border-black py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center break-words px-4">
            Traditional Study vs. This App
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Old Way */}
            <div className="bg-white border-4 border-black p-6 opacity-60">
              <h3 className="text-xl font-bold mb-4 text-slate-800">❌ Free PDFs & Textbooks</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Boring walls of text</li>
                <li>• No progress tracking</li>
                <li>• No practice exams</li>
                <li>• Requires internet to access</li>
                <li>• No daily operational tools</li>
                <li>• Easy to procrastinate</li>
              </ul>
            </div>

            {/* New Way */}
            <div className="bg-[#2E0854] border-4 border-black p-6 text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-bold mb-4">✅ This Training App</h3>
              <ul className="space-y-2">
                <li>• Interactive flashcards & games</li>
                <li>• Points, badges, leaderboards</li>
                <li>• Timed 40-question mock exams</li>
                <li>• Works 100% offline</li>
                <li>• Daily kitchen safety tools</li>
                <li>• Engaging & hard to quit</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="relative border-y-4 border-black py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Restaurant kitchen background"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/af7cae1d4_kichen.jpg"
                alt="Professional kitchen team in action"
                className="w-full h-96 object-cover border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-6 break-words">
                Tools You'll Actually Use After Certification
              </h2>
              <p className="text-base sm:text-lg text-slate-600 mb-8 break-words">
                Most apps stop at studying. We give you daily operational tools that keep you compliant long after you pass the exam.
              </p>
              
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 bg-green-400 border-2 border-black flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-black" />
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 font-medium break-words">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots Demo */}
      <section className="bg-gradient-to-br from-[hsl(var(--celestial-gray))] to-white border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4">
            See The App In Action
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Beautiful, intuitive interface designed for real-world food safety managers
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-[#2E0854] p-4 border-b-4 border-black">
                <h3 className="text-white font-bold flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Interactive Flashcards
                </h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
                alt="Flashcard interface"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Swipe through 50+ flashcards covering temperatures, pathogens, and procedures
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-[hsl(var(--galaxy-blue))] p-4 border-b-4 border-black">
                <h3 className="text-black font-bold flex items-center gap-2">
                  <ClipboardList className="w-5 h-5" />
                  Timed Practice Exams
                </h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1606787366850-de6ba86b9412?w=800&q=80"
                alt="Practice exam interface"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  40-question exams with instant feedback and detailed explanations
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-green-500 p-4 border-b-4 border-black">
                <h3 className="text-black font-bold flex items-center gap-2">
                  <ThermometerSun className="w-5 h-5" />
                  Temperature Checker
                </h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Temperature checker tool"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Instant validation for cooking temps, danger zones, and cooling processes
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-amber-400 p-4 border-b-4 border-black">
                <h3 className="text-black font-bold flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Gamification & Badges
                </h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                alt="Achievements and badges"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Earn points, unlock badges, and compete on leaderboards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Tools Showcase */}
      <section className="bg-gradient-to-br from-[hsl(var(--celestial-gray))] to-[hsl(var(--nebula-glow))]/20 border-b-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-12">
            Real Kitchen, Real Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/af7cae1d4_kichen.jpg"
                alt="Professional kitchen team"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">Professional Environment</h3>
                <p className="text-sm text-slate-600">Train with real-world scenarios from actual restaurant kitchens</p>
              </div>
            </div>
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src="https://images.unsplash.com/photo-1606787366850-de6ba86b9412?w=600&q=80"
                alt="Food safety"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">Safety First</h3>
                <p className="text-sm text-slate-600">Master temperature control, sanitation, and hazard prevention</p>
              </div>
            </div>
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
                alt="Team success"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">Join Thousands</h3>
                <p className="text-sm text-slate-600">Study alongside aspiring managers from around the world</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Details */}
      <section className="bg-white border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[hsl(var(--celestial-gray))] border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="space-y-6">
              <div className="bg-white border-2 border-black p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-[#2E0854]" />
                  <p className="font-bold">5-Week Curriculum</p>
                </div>
                <p className="text-sm text-slate-600">Structured study plan from basics to certification</p>
              </div>
              
              <div className="bg-white border-2 border-black p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Brain className="w-5 h-5 text-[#2E0854]" />
                  <p className="font-bold">Interactive Quizzes</p>
                </div>
                <p className="text-sm text-slate-600">Test your knowledge before the real exam</p>
              </div>
              
              <div className="bg-white border-2 border-black p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Wifi className="w-5 h-5 text-[#2E0854]" />
                  <p className="font-bold">Offline Access</p>
                </div>
                <p className="text-sm text-slate-600">All guides work without internet connection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="bg-white border-y-4 border-black py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4 break-words px-4">
            Choose Your Path to Certification
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto break-words px-4">
            All plans include full curriculum, practice exams, and lifetime access to daily tools
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free Trial */}
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Free Trial</h3>
                <div className="text-4xl font-bold text-[#2E0854] mb-2">$0</div>
                <p className="text-sm text-slate-600">First 3 days free</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">Access Week 1 & 2 content</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">20 practice questions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">Basic flashcards</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">All kitchen tools</span>
                </li>
              </ul>
              <Button 
                onClick={handleSignUp}
                className="w-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                variant="outline"
              >
                Start Free Trial
              </Button>
            </div>

            {/* Most Popular */}
            <div className="bg-[#2E0854] border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 border-2 border-black px-4 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <p className="text-xs font-bold text-black">MOST POPULAR</p>
              </div>
              <div className="text-center mb-6 mt-4">
                <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
                <div className="text-4xl font-bold text-amber-400 mb-2">$39</div>
                <p className="text-sm text-[#c4b5fd]">per month</p>
              </div>
              <ul className="space-y-3 mb-6 text-white">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>Full 5-week curriculum</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>Unlimited practice exams</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>AI Study Assistant</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>Personalized study path</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>Certificate generator</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--nebula-glow))] flex-shrink-0 mt-0.5" />
                  <span>Priority support</span>
                </li>
              </ul>
              <Button 
                onClick={handleSignUp}
                className="w-full bg-amber-400 hover:bg-amber-500 text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                Start Premium
              </Button>
            </div>

            {/* Lifetime */}
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Lifetime</h3>
                <div className="text-4xl font-bold text-[#2E0854] mb-2">$149</div>
                <p className="text-sm text-slate-600">One-time payment</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">Everything in Premium</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">Lifetime access</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">All future updates</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">Re-certification courses</span>
                </li>
              </ul>
              <Button 
                onClick={handleSignUp}
                className="w-full bg-green-500 hover:bg-green-600 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                Get Lifetime Access
              </Button>
            </div>
          </div>

          <p className="text-center text-slate-600 mt-8">
            💳 All plans include 60-day money-back guarantee • Cancel anytime
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[hsl(var(--celestial-gray))] border-y-4 border-black py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4 break-words px-4">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-slate-600 mb-12">
            Everything you need to know about getting ServSafe Manager certified
          </p>
          
          <div className="space-y-4">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                Will this actually help me pass the ServSafe Manager exam?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                Yes! 94% of our users pass on their first try. Our curriculum covers all 5 domains tested on the ServSafe Manager exam, with 40+ practice questions that mirror the real test. We're so confident that we offer a 100% money-back guarantee if you fail.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                Is this an official ServSafe course?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                We're a ServSafe Manager study preparation app, not the official ServSafe certification provider. You'll still need to register and pay for the actual ServSafe exam separately through their official channels. Think of us as your personal study coach that dramatically increases your chances of passing.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                What if I fail the exam after completing your course?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                Complete our 5-week program and fail? We'll refund 100% of your payment, no questions asked. We've helped 10,000+ managers pass, and we stand behind our training.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                Can I really study offline?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                Absolutely. All lessons, flashcards, and tools work 100% offline after initial download. Perfect for studying during your commute or in areas with poor internet.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                How is this different from free YouTube videos or PDFs?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                Free materials are scattered, boring, and lack structure. We provide gamified learning, timed practice exams, instant feedback, progress tracking, and real-world tools you'll use after certification. Plus, our 94% pass rate speaks for itself.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                What if I need more than 5 weeks to study?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                No problem! The 5-week timeline is a guide. With Premium or Lifetime access, study at your own pace. Some users finish in 3 weeks, others take 8. You have full flexibility.
              </p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 break-words">
                Can I cancel anytime?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 break-words">
                Yes, cancel your Premium subscription anytime from your account settings. No hidden fees, no cancellation charges. Lifetime access is yours forever with a one-time payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Money-Back Guarantee Section */}
      <section className="bg-amber-50 border-y-4 border-black py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-32 h-32 bg-green-500 border-4 border-black flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Shield className="w-16 h-16 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 mb-3 break-words">
                  100% Pass Guarantee or Full Refund
                </h3>
                <p className="text-base sm:text-lg text-slate-600 mb-4 break-words">
                  Complete our 5-week program and fail your ServSafe Manager exam? We'll refund every penny. No questions asked. That's how confident we are.
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-slate-700">60-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-slate-700">Zero risk to you</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-slate-700">Instant refund if you fail</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="bg-amber-50 border-y-4 border-amber-600 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 text-center break-words px-4">⚠️ Important Disclaimer</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center mb-4 break-words px-4">
              <strong>This platform is a study aid for exam preparation.</strong> While we've helped thousands of students prepare for their ServSafe Manager Certification, we do not guarantee that you will pass the official exam. Your success depends on your individual effort, study habits, and test-taking abilities.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 text-center break-words px-4">
              This is not an official ServSafe certification provider. You must register for and take the official ServSafe Manager Certification Exam separately through an approved testing center.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative border-t-4 border-black py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1600&q=80"
            alt="Professional kitchen"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E0854]/90 via-[#1e1b4b]/90 to-[#2E0854]/90" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-2 bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <p className="font-bold text-black">🔥 Limited Time: 3-Day Free Trial</p>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 break-words px-4">
              Join 10,000+ Certified Managers
            </h2>
            <p className="text-lg sm:text-xl text-purple-100 mb-10 break-words px-4">
              Start free. No credit card needed. Pass guaranteed or full refund.
            </p>
            
            {!emailSubmitted ? (
              <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-14 text-lg border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white"
                  />
                  <Button 
                    type="submit"
                    size="lg"
                    className="bg-amber-400 hover:bg-amber-500 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 whitespace-nowrap h-14"
                  >
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
                <p className="text-sm text-purple-100 mt-4">
                  ✓ Cancel anytime • ✓ No credit card required • ✓ 94% pass rate
                </p>
              </form>
            ) : (
              <div className="bg-green-500 border-4 border-black p-4 max-w-md mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="text-black font-bold">✅ Success! Taking you to your dashboard...</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-black py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <p className="text-slate-600 font-medium">Made possible by</p>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
                alt="Speak Life Learning Academy"
                className="h-12 w-auto"
              />
              <p className="text-slate-800 font-bold">Speak Life Learning Academy</p>
            </div>
            <p className="text-slate-600 text-sm">
              © 2026 Food Manager Pro • Built for food safety professionals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}