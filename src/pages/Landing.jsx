import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ChefHat, Shield, Brain, Clock, Wifi, CheckCircle, 
  ThermometerSun, Users, Award, ArrowRight, LogIn, Trophy, Target, Zap, ClipboardList
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Landing() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await base44.auth.me();
        if (user) {
          navigate(createPageUrl('Home'));
        }
      } catch (e) {
        // User not authenticated, stay on landing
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
      title: 'Crisis Ready',
      description: 'Decision trees for staff illness, outbreak protocols, and emergency checklists when seconds matter.'
    }
  ];

  const features = [
    'Interactive Temperature Checker with instant validation',
    'Smart Fridge tool prevents cross-contamination',
    'TCS Food Tracker automates 7-day expiration rule',
    'Crisis Mode for outbreak response protocols',
    'Staff Health Decision Tree for exclude/restrict decisions',
    'Sanitation Station with 3-compartment sink guide'
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      {/* Navigation */}
      <nav className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800">ServSafe Manager</h1>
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
      <section className="relative overflow-hidden bg-[#5B21B6] border-b-4 border-black">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80" 
            alt="Professional chef"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#5B21B6] via-[#5B21B6]/90 to-[#5B21B6]/70" />
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-sky-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <p className="font-bold text-black">5-Week Certification Prep • 100% Free to Start</p>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Pass ServSafe Manager.<br />
              Get Certified in 5 Weeks.
            </h1>
            
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              The only study app with gamification, timed practice exams, and real-time kitchen safety tools. Works offline. No equipment needed.
            </p>
            
            <div className="flex items-center justify-center gap-6 mb-10 text-white">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sky-400" />
                <span>40+ Practice Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sky-400" />
                <span>Works Offline</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sky-400" />
                <span>Gamified Learning</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleSignUp}
                size="lg"
                className="bg-sky-400 hover:bg-sky-500 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6"
              >
                Start Training Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Button 
                onClick={handleLogin}
                size="lg"
                variant="outline"
                className="bg-white hover:bg-gray-100 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-8 py-6"
              >
                <LogIn className="w-5 h-5 mr-2" />
                Log In
              </Button>
            </div>
          </motion.div>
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
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Why Managers Choose This Over Free Resources
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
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
                <div className="w-12 h-12 bg-sky-400 border-2 border-black flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white border-y-4 border-black py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-[#5B21B6] mb-2">40+</div>
              <p className="text-slate-600">Practice Questions</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-4xl font-bold text-[#5B21B6] mb-2">10</div>
              <p className="text-slate-600">Achievement Badges</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-4xl font-bold text-[#5B21B6] mb-2">100%</div>
              <p className="text-slate-600">Works Offline</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="text-4xl font-bold text-[#5B21B6] mb-2">Free</div>
              <p className="text-slate-600">To Get Started</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Story Section */}
      <section className="relative bg-white border-b-4 border-black py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80" 
            alt="Success"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="bg-gradient-to-r from-[#5B21B6] to-purple-600 border-4 border-black p-8 text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80"
                alt="Restaurant kitchen"
                className="w-48 h-48 object-cover border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              />
              <div>
                <h3 className="text-2xl font-bold mb-4">From Zero to Certified Manager</h3>
                <p className="text-teal-100 mb-4">
                  "I went from nervous line cook to certified manager in 5 weeks. The practice exams and daily tools gave me confidence I never had before. Now I'm running my own kitchen."
                </p>
                <p className="font-bold">— Maria Rodriguez, Kitchen Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-sky-100 border-b-4 border-black py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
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
            <div className="bg-[#5B21B6] border-4 border-black p-6 text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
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
      <section className="bg-white border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Professional chef in kitchen"
                className="w-full h-96 object-cover border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Tools You'll Actually Use After Certification
              </h2>
              <p className="text-lg text-slate-600 mb-8">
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
                    <p className="text-slate-700 font-medium">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            </div>
            </div>
            </section>

            {/* Visual Tools Showcase */}
            <section className="bg-gradient-to-br from-sky-100 to-purple-100 border-b-4 border-black py-16">
            <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-12">
            Real Kitchen, Real Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80"
                alt="Commercial kitchen"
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
            <div className="bg-sky-100 border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="space-y-6">
                <div className="bg-white border-2 border-black p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-5 h-5 text-[#5B21B6]" />
                    <p className="font-bold">5-Week Curriculum</p>
                  </div>
                  <p className="text-sm text-slate-600">Structured study plan from basics to certification</p>
                </div>
                
                <div className="bg-white border-2 border-black p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Brain className="w-5 h-5 text-[#5B21B6]" />
                    <p className="font-bold">Interactive Quizzes</p>
                  </div>
                  <p className="text-sm text-slate-600">Test your knowledge before the real exam</p>
                </div>
                
                <div className="bg-white border-2 border-black p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Wifi className="w-5 h-5 text-[#5B21B6]" />
                    <p className="font-bold">Offline Access</p>
                  </div>
                  <p className="text-sm text-slate-600">All guides work without internet connection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#5B21B6] border-t-4 border-black py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Start Your Certification Journey Today
            </h2>
            <p className="text-xl text-teal-100 mb-10">
              Free to start. No credit card required. Pass your exam in 5 weeks or study at your own pace.
            </p>
            
            <Button 
              onClick={handleSignUp}
              size="lg"
              className="bg-sky-400 hover:bg-sky-500 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-lg px-12 py-6"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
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
              © 2026 ServSafe Manager Training App • Built for food safety professionals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}