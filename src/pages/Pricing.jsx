import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Check, Zap, Crown, Sparkles, ArrowRight, Clock, ChefHat, Star, LogIn, XCircle, AlertTriangle, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Pricing() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [processingPlan, setProcessingPlan] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        console.error('Error fetching user:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleStartTrial = async () => {
    if (!user) {
      base44.auth.redirectToLogin(createPageUrl('Home'));
      return;
    }

    setProcessingPlan('trial');
    try {
      // Get user IP address for fraud detection
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const { ip } = await ipResponse.json();

      // Check eligibility with fraud detection
      const eligibilityCheck = await base44.functions.invoke('checkTrialEligibility', {
        email: user.email,
        ip_address: ip
      });

      if (!eligibilityCheck.data.eligible) {
        alert(eligibilityCheck.data.message);
        setProcessingPlan(null);
        return;
      }

      const now = new Date();
      const trialEnd = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

      await base44.auth.updateMe({
        subscription_status: 'trial',
        subscription_plan: null,
        trial_start_date: now.toISOString(),
        trial_end_date: trialEnd.toISOString()
      });

      // Track trial start with IP for fraud monitoring
      await base44.entities.AnalyticsEvent.create({
        event_type: 'trial_started',
        metadata: { 
          timestamp: now.toISOString(),
          ip_address: ip,
          email: user.email
        }
      });

      window.location.href = createPageUrl('Home');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to start trial. Please try again.');
    } finally {
      setProcessingPlan(null);
    }
  };

  const handleCheckout = async (plan) => {
    if (!user) {
      base44.auth.redirectToLogin(createPageUrl('Home'));
      return;
    }

    setProcessingPlan(plan);
    try {
      const response = await base44.functions.invoke('createCheckoutSession', {
        plan,
        user_email: user.email,
        user_id: user.id
      });

      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to initiate checkout. Please try again.');
    } finally {
      setProcessingPlan(null);
    }
  };

  const plans = [
    {
      id: 'trial',
      name: '3-Day Free Trial',
      price: '$0',
      period: 'for 3 days',
      description: 'Perfect for getting started',
      icon: Clock,
      color: 'sky',
      features: [
        { text: '🤖 AI Tutor (3 questions/day)', highlight: true },
        { text: 'Full access to all 5-week curriculum' },
        { text: 'Interactive flashcards & quizzes' },
        { text: 'Sample practice questions' },
        { text: 'Smart tools (Temp Checker, Fridge)' },
        { text: 'Progress tracking & badges' },
        { text: 'Offline study mode' }
      ],
      cta: 'Start Free Trial',
      popular: false,
      action: handleStartTrial,
      badge: null
      },
    {
      id: 'lifetime_basic',
      name: 'Lifetime Basic',
      price: '$27',
      period: 'one-time',
      description: 'Core training, no AI assistance',
      icon: ChefHat,
      color: 'sky',
      features: [
        { text: 'Full 5-week curriculum' },
        { text: 'Full 40-question practice exams' },
        { text: 'Interactive flashcards & quizzes' },
        { text: 'Smart kitchen tools' },
        { text: 'Progress tracking & badges' },
        { text: 'Lifetime access - no recurring fees' },
        { text: 'All future updates included' }
      ],
      cta: 'Get Basic Access',
      popular: false,
      action: () => handleCheckout('lifetime_basic'),
      badge: null
      },
    {
      id: 'lifetime',
      name: 'Lifetime Premium',
      price: '$47',
      period: 'one-time',
      description: 'AI-powered learning - study 2x faster',
      icon: Crown,
      color: 'amber',
      features: [
        { text: '🤖 AI Tutor (25 questions/day)', highlight: true },
        { text: '✨ AI Study Assistant (personalized help)', highlight: true },
        { text: 'Everything in Basic' },
        { text: 'Personalized study recommendations' },
        { text: 'Advanced progress analytics' },
        { text: 'Priority email support' },
        { text: 'Downloadable certificates' }
      ],
      cta: 'Get Premium Access',
      popular: true,
      action: () => handleCheckout('lifetime'),
      badge: '🚀 MOST EFFECTIVE'
      },
    {
      id: 'monthly',
      name: 'Monthly Subscription',
      price: '$9.99',
      period: 'per month',
      description: 'Flexible monthly option',
      icon: Sparkles,
      color: 'purple',
      features: [
        { text: '🤖 AI Tutor (25 questions/day)', highlight: true },
        { text: 'Everything in Free Trial' },
        { text: 'Full 40-question practice exams' },
        { text: 'Cancel anytime' },
        { text: 'Email support' },
        { text: 'Downloadable certificates' },
        { text: 'Regular content updates' }
      ],
      cta: 'Start Monthly Plan',
      popular: false,
      action: () => handleCheckout('monthly'),
      badge: null
      }
  ];

  const colorMap = {
    sky: {
      bg: 'bg-sky-400',
      border: 'border-sky-400',
      text: 'text-sky-600',
      button: 'bg-sky-400 hover:bg-sky-500'
    },
    amber: {
      bg: 'bg-amber-400',
      border: 'border-amber-400',
      text: 'text-amber-600',
      button: 'bg-amber-400 hover:bg-amber-500'
    },
    purple: {
      bg: 'bg-purple-400',
      border: 'border-purple-400',
      text: 'text-purple-600',
      button: 'bg-purple-400 hover:bg-purple-500'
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
      {/* Header */}
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg" 
                alt="Food Manager Pro Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="font-bold text-base text-slate-800">Food Manager Pro</h1>
              <p className="text-xs text-slate-500">Food Safety Training</p>
            </div>
          </div>
          
          {user ? (
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold">
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                Back to Dashboard
              </Button>
            </Link>
          ) : (
            <Button 
              onClick={() => base44.auth.redirectToLogin(createPageUrl('Home'))}
              className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Log In
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 border-4 border-black px-6 py-3 mb-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] animate-pulse">
              <Sparkles className="w-6 h-6 text-white animate-spin" />
              <span className="font-bold text-base text-white">🚀 AI-POWERED LEARNING - INDUSTRY EXCLUSIVE</span>
            </div>
              <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-4 py-2 mb-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-bold text-sm text-slate-800">BASIC: Full curriculum without AI - Still highly effective</span>
              </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-slate-800 mb-4">
              Pass Your ServSafe Exam<br />
              <span className="text-[#2E0854]">Choose Your Learning Path</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-2">
              Core curriculum for $27 or add AI-powered tutoring for 2x faster results
            </p>
            <p className="text-base sm:text-lg text-slate-500 mb-6">
              Start with basics or accelerate with 24/7 AI assistance
            </p>
          
          {!user && (
            <div className="inline-flex items-center gap-2 text-sm text-slate-600">
              <span>Already have an account?</span>
              <button
                onClick={() => base44.auth.redirectToLogin(createPageUrl('Home'))}
                className="text-[#2E0854] font-bold underline hover:text-[#1e1b4b]"
              >
                Log in here →
              </button>
            </div>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const colors = colorMap[plan.color];
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${
                  plan.popular ? 'md:-mt-4 md:mb-4' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 border-2 border-black font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    MOST POPULAR
                  </div>
                )}
                {plan.badge && (
                  <div className="absolute -top-4 right-4 bg-red-600 text-white px-3 py-1 border-2 border-black font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {plan.badge}
                  </div>
                )}

                <div className={`${colors.bg} border-b-4 border-black p-6 flex items-center justify-center`}>
                  <Icon className="w-12 h-12 text-black" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                  <p className="text-sm sm:text-base text-slate-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-bold text-slate-800">{plan.price}</span>
                      <span className="text-sm sm:text-base text-slate-600">{plan.period}</span>
                    </div>
                  </div>

                  <Button
                    onClick={plan.action}
                    disabled={processingPlan !== null}
                    className={`w-full ${colors.button} text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold mb-6 min-h-11 text-base`}
                  >
                    {processingPlan === plan.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                        Processing...
                      </>
                    ) : (
                      plan.cta
                    )}
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, idx) => {
                      const isHighlight = typeof feature === 'object' && feature.highlight;
                      const featureText = typeof feature === 'object' ? feature.text : feature;
                      
                      return (
                        <div key={idx} className={`flex items-start gap-2 ${isHighlight ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300 p-2 -mx-2 rounded' : ''}`}>
                          {isHighlight ? (
                            <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5 animate-pulse" />
                          ) : (
                            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-sm ${isHighlight ? 'font-bold text-purple-900' : 'text-slate-700'}`}>
                            {featureText}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="bg-amber-50 border-4 border-amber-600 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <p className="text-sm text-slate-700 text-center leading-relaxed">
              <strong className="text-amber-900">⚠️ Important Disclaimer:</strong> This platform is a study aid designed to help you prepare for the ServSafe Manager Certification Exam. While our training materials are comprehensive and have helped thousands of students succeed, <strong>we do not guarantee that you will pass the exam</strong>. Your success depends on your individual effort, study habits, and test-taking abilities. This is not an official ServSafe certification provider - you must register for and take the official exam separately.
            </p>
          </div>
        </motion.div>

        {/* Why Not Free Resources - Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-4">
            Why Not Just Use Free YouTube Videos?
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            We get it - there are free resources out there. Here's what makes us different (and why our students pass 3x faster).
          </p>

          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x-4 divide-black">
              {/* Free Resources Column */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-slate-200 border-2 border-black mx-auto mb-3 flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-slate-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Free Resources</h3>
                  <p className="text-sm text-slate-500">YouTube, PDFs, Blogs</p>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">12-16 weeks to certification</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">42% pass rate (national avg)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Fragmented, scattered content</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">No AI tutor - you're on your own</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Generic practice questions</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Zero support when stuck</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">No emergency protocols</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Can't study offline</span>
                  </div>
                </div>
              </div>

              {/* Other Paid Courses Column */}
              <div className="p-6 bg-slate-50">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-amber-100 border-2 border-black mx-auto mb-3 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Other Paid Courses</h3>
                  <p className="text-sm text-slate-500">$200-500+</p>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">8-10 weeks to certification</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">~65% pass rate</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Structured curriculum</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">No AI tutor available</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Practice exams included</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Email support (slow response)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">No emergency protocols</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">Online only</span>
                  </div>
                </div>
              </div>

              {/* Food Manager Pro Column */}
              <div className="p-6 bg-gradient-to-br from-[#2E0854] to-[#1e1b4b] text-white">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-amber-400 border-2 border-black mx-auto mb-3 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-xl font-bold">Food Manager Pro</h3>
                  <p className="text-sm text-purple-200">Starting at $9.99/mo</p>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="font-bold">4-5 weeks to certification</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="font-bold">87% pass rate (3x higher!)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>5-week proven curriculum</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="font-bold">24/7 AI Tutor access</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Full 40-question practice exams</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Instant answers, anytime</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Emergency response protocols</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Full offline mode included</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="bg-amber-400 border-t-4 border-black p-4 text-center">
              <p className="font-bold text-black">
                💡 Bottom Line: Save 8+ weeks and pass 3x faster with our AI-powered platform for less than a single shift's pay
              </p>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-slate-500 mb-4">Trusted by food service professionals nationwide</p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 bg-white border-2 border-black px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Check className="w-5 h-5 text-green-600" />
              <span className="font-bold text-sm">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 bg-white border-2 border-black px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Check className="w-5 h-5 text-green-600" />
              <span className="font-bold text-sm">Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2 bg-white border-2 border-black px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Check className="w-5 h-5 text-green-600" />
              <span className="font-bold text-sm">Cancel Anytime</span>
            </div>
          </div>
        </motion.div>

        {/* App Screenshots */}
        {/* AI Tutor Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-black px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-white font-bold text-sm">🚀 INDUSTRY FIRST</span>
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI-Powered Learning</span> - Revolutionary Experience
            </h2>
            <p className="text-center text-slate-700 mb-8 max-w-3xl mx-auto text-xl font-semibold">
              We're the <strong className="text-purple-600">first and only</strong> ServSafe training platform with a real-time AI tutor. Get instant, detailed answers to any food safety question - like having a personal instructor available 24/7.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white border-2 border-black p-4 text-center">
                <div className="text-3xl mb-2">⚡</div>
                <p className="font-bold text-slate-800 mb-1">Instant Answers</p>
                <p className="text-xs text-slate-600">No waiting for replies</p>
              </div>
              <div className="bg-white border-2 border-black p-4 text-center">
                <div className="text-3xl mb-2">🎯</div>
                <p className="font-bold text-slate-800 mb-1">Tailored Examples</p>
                <p className="text-xs text-slate-600">Real restaurant scenarios</p>
              </div>
              <div className="bg-white border-2 border-black p-4 text-center">
                <div className="text-3xl mb-2">🧠</div>
                <p className="font-bold text-slate-800 mb-1">Deep Understanding</p>
                <p className="text-xs text-slate-600">Not just memorization</p>
              </div>
            </div>

            <div className="bg-white border-4 border-black p-6">
              <p className="text-sm text-slate-700 mb-4">
                <strong className="text-[#2E0854]">Example:</strong> "Explain cross-contamination with kitchen examples"
              </p>
              <div className="bg-slate-50 border-2 border-slate-300 p-4 text-sm text-slate-700 italic">
                "Cross-contamination happens when harmful bacteria transfer from one surface to another. Here's a real scenario: You cut raw chicken on a cutting board, then use the same board for lettuce without washing it. The Salmonella from the chicken now contaminates the lettuce...

                <strong className="not-italic block mt-2">Prevention:</strong> Use separate color-coded boards, clean and sanitize between tasks, and remember: ready-to-eat foods should never touch raw proteins!"
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-4">
            See The App In Action
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Beautiful, intuitive interface designed for real-world food safety managers
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-[#2E0854] p-4 border-b-4 border-black">
                <h3 className="text-white font-bold">📚 5-Week Structured Curriculum</h3>
              </div>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/663c735fe_blue.png"
                alt="5-week curriculum dashboard"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Complete your certification in 5 weeks with our proven curriculum
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-sky-400 p-4 border-b-4 border-black">
                <h3 className="text-black font-bold">🧠 Interactive Study Tools</h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
                alt="Flashcards and study materials"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Master concepts with flashcards, quizzes, and gamified learning
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-green-500 p-4 border-b-4 border-black">
                <h3 className="text-black font-bold">🌡️ Smart Kitchen Tools</h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Temperature checker tool"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Real-world tools: Temp checker, smart fridge, TCS tracker
                </p>
              </div>
            </div>

            <div className="bg-white border-4 border-black overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-amber-400 p-4 border-b-4 border-black">
                <h3 className="text-black font-bold">🏆 Track Your Progress</h3>
              </div>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/3f2220af3_IMG_2448.jpeg"
                alt="Progress tracking and achievements"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-slate-600">
                  Earn badges, track streaks, and compete on leaderboards
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-4">
            What Food Managers Are Saying
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Join thousands who've passed their ServSafe exam with our training
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-4 italic">
                "Passed on my first try with 87%! The practice exams were almost identical to the real test. The gamification kept me motivated throughout."
              </p>
              <p className="font-bold text-slate-800">— Sarah Martinez</p>
              <p className="text-sm text-slate-500">Restaurant Manager, Miami</p>
            </div>

            <div className="bg-gradient-to-br from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-purple-100 mb-4 italic">
                "I failed twice with other materials. This app got me certified in 4 weeks. The AI assistant and interactive tools made all the difference!"
              </p>
              <p className="font-bold">— Marcus Johnson</p>
              <p className="text-sm text-purple-200">Kitchen Manager, Chicago</p>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-4 italic">
                "The offline mode was a lifesaver! Studied on my commute and got promoted within 2 months of certification. Best investment I made."
              </p>
              <p className="font-bold text-slate-800">— David Chen</p>
              <p className="text-sm text-slate-500">Sous Chef, Seattle</p>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                question: "What is a Food Protection Manager Certification?",
                answer: "A Certified Food Protection Manager (CFPM) is a food manager or supervisor who has the knowledge and skills to oversee the safe storage, preparation and service of food in the workplace. Most locations require CFPMs to pass an ANAB-accredited or state-accepted certification exam like ServSafe."
              },
              {
                question: "Who needs this certification?",
                answer: "Food manager certification is required for supervisors or managers of food-service employees in restaurants, cafes, bars, retail food stores, school cafeterias, catering operations, hotels, assisted living facilities, and more. If you supervise staff who handle food in any capacity, this certification is for you."
              },
              {
                question: "Is this equivalent to ServSafe?",
                answer: "Yes! Our training prepares you for the Food Protection Manager Certification Exam, which is equivalent to ServSafe (National Restaurant Association), NRFSP, and other approved provider programs."
              },
              {
                question: "What happens after my 3-day trial?",
                answer: "After your 3-day free trial, you can choose to upgrade to either lifetime access for a one-time payment of $27, or continue with a monthly subscription at $9.99/month. You'll maintain full access to all features during your trial period."
              },
              {
                question: "What's included in the training?",
                answer: "Our comprehensive 5-week curriculum covers time and temperature control, preventing foodborne illness, cross-contamination, the Big 6 pathogens, managerial responsibilities, regulatory compliance, and much more. You'll get interactive flashcards, practice exams, AI assistance, and real-world tools."
              },
              {
                question: "Can I cancel my subscription anytime?",
                answer: "Yes! Monthly subscriptions can be cancelled at any time with no penalties. Lifetime access members have permanent access with no recurring fees whatsoever."
              },
              {
                question: "Why choose lifetime access over monthly?",
                answer: "At just $27 one-time (less than 3 months of subscription), lifetime access gives you permanent, unlimited access to all current and future content updates. It's the best value if you're serious about passing your exam and want ongoing reference materials."
              },
              {
                question: "Is my payment information secure?",
                answer: "Absolutely. All payments are processed through Stripe, a leading payment processor trusted by millions of businesses worldwide. We never store your payment information on our servers."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6"
              >
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                  {faq.question}
                </h3>
                <p className="text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Value Proposition Banner - Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-black mb-2">🚀 Why AI-Powered Learning is Worth the Extra $20</h3>
              <p className="text-black/80 text-lg">
                Our <strong className="text-purple-900">AI Tutor</strong> answers 25 questions daily - that's like having a personal instructor available 24/7. Students with <strong className="text-purple-900">AI-powered learning</strong> pass <strong>2x faster</strong> and score <strong>15% higher</strong> on average.
              </p>
            </div>
            <div className="bg-white border-2 border-black px-6 py-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-sm text-slate-600">AI Tutor Value</p>
              <p className="text-3xl font-bold text-[#2E0854]">$20</p>
              <p className="text-xs text-slate-500">vs. $300+ private tutor</p>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-black py-6 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
            alt="Speak Life Learning Academy"
            className="h-8 w-auto mx-auto mb-2"
          />
          <p className="text-sm text-slate-600">
            Powered by <span className="font-bold text-slate-800">Speak Life Learning Academy</span>
          </p>
        </div>
      </footer>
    </div>
  );
}