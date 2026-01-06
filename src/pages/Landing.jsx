import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ChefHat, Shield, Brain, Clock, Wifi, CheckCircle, 
  ThermometerSun, Users, Award, ArrowRight, LogIn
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
      icon: Shield,
      title: 'Pass Your ServSafe Exam',
      description: 'Comprehensive 5-week curriculum covering all essential food safety topics with proven study methods.'
    },
    {
      icon: Brain,
      title: 'Smart Study Tools',
      description: 'Interactive flashcards, quizzes, and visual infographics designed for quick retention and recall.'
    },
    {
      icon: ThermometerSun,
      title: 'Real-Time Safety Tools',
      description: 'Temperature checker, smart fridge organizer, and TCS tracker to keep your kitchen compliant daily.'
    },
    {
      icon: Wifi,
      title: 'Works Offline',
      description: 'Access all safety guides and critical information even without internet—perfect for basement kitchens.'
    },
    {
      icon: Users,
      title: 'Staff Health & Crisis Management',
      description: 'Decision trees and checklists to handle employee illness and foodborne outbreak scenarios confidently.'
    },
    {
      icon: Award,
      title: 'Built for Managers',
      description: 'Created by food safety professionals for real-world restaurant operations and underserved communities.'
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
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-sky-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <p className="font-bold text-black">Pass Your Exam • Run a Safer Kitchen</p>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Master Food Safety.<br />
              Protect Your Community.
            </h1>
            
            <p className="text-xl text-teal-100 mb-10 max-w-2xl mx-auto">
              Complete ServSafe training with interactive tools designed for real kitchens. 
              Study offline, pass your exam, and keep your operation compliant—even in challenging environments.
            </p>
            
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
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Built specifically for food service managers in underserved communities—no fancy equipment or reliable internet required.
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

      {/* Features List */}
      <section className="bg-white border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Practical Tools for Daily Operations
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Beyond studying—get instant answers to real kitchen situations. Check temperatures, organize your cooler, track food dates, and respond to health emergencies.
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
              Ready to Become a Certified Manager?
            </h2>
            <p className="text-xl text-teal-100 mb-10">
              Join managers who are making their communities safer, one meal at a time.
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