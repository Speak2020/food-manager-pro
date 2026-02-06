import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, Zap, Crown, Clock, XCircle } from 'lucide-react';

export default function TestSubscriptions() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        if (userData.role !== 'admin') {
          window.location.href = createPageUrl('Home');
          return;
        }
        setUser(userData);
      } catch (e) {
        window.location.href = createPageUrl('Landing');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const setSubscription = async (status, plan = null) => {
    setUpdating(status);
    try {
      const updateData = { subscription_status: status };
      if (plan) updateData.subscription_plan = plan;
      
      // Add trial dates if setting trial
      if (status === 'trial') {
        const now = new Date();
        const trialEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        updateData.trial_start_date = now.toISOString();
        updateData.trial_end_date = trialEnd.toISOString();
      }
      
      await base44.auth.updateMe(updateData);
      
      // Refresh user data
      const userData = await base44.auth.me();
      setUser(userData);
      
      alert('Subscription updated! Refresh the app to see changes.');
    } catch (error) {
      alert('Failed to update: ' + error.message);
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const subscriptions = [
    {
      id: 'trial',
      name: '7-Day Free Trial',
      status: 'trial',
      plan: null,
      icon: Clock,
      color: 'bg-sky-400',
      features: ['3 AI questions/day', 'All curriculum', 'Sample practice questions']
    },
    {
      id: 'lifetime_basic',
      name: 'Lifetime Basic',
      status: 'active',
      plan: 'lifetime_basic',
      icon: Zap,
      color: 'bg-blue-500',
      features: ['Full curriculum', 'Full practice exams', 'No AI tutor']
    },
    {
      id: 'lifetime',
      name: 'Lifetime Premium',
      status: 'active',
      plan: 'lifetime',
      icon: Crown,
      color: 'bg-amber-400',
      features: ['Everything in Basic', '25 AI questions/day', 'AI Study Assistant']
    },
    {
      id: 'monthly',
      name: 'Monthly Subscription',
      status: 'active',
      plan: 'monthly',
      icon: Zap,
      color: 'bg-purple-500',
      features: ['All premium features', 'Cancel anytime']
    },
    {
      id: 'none',
      name: 'No Subscription',
      status: null,
      plan: null,
      icon: XCircle,
      color: 'bg-slate-400',
      features: ['Locked state', 'Pricing page access only']
    }
  ];

  const currentStatus = user?.subscription_status;
  const currentPlan = user?.subscription_plan;

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-bold text-xl text-slate-800">Test Subscription Tiers</h1>
          </div>
          <Link to={createPageUrl('AdminDashboard')}>
            <Button variant="outline" className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Admin
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white border-4 border-black p-6 mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Current Status</h2>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-slate-100 border-2 border-slate-300">
              <span className="text-sm text-slate-600">Status:</span>
              <span className="ml-2 font-bold text-slate-800">
                {currentStatus || 'None'}
              </span>
            </div>
            {currentPlan && (
              <div className="px-4 py-2 bg-slate-100 border-2 border-slate-300">
                <span className="text-sm text-slate-600">Plan:</span>
                <span className="ml-2 font-bold text-slate-800">{currentPlan}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub) => {
            const Icon = sub.icon;
            const isActive = currentStatus === sub.status && 
                           (sub.plan === null || currentPlan === sub.plan);
            
            return (
              <div
                key={sub.id}
                className={`bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden ${
                  isActive ? 'ring-4 ring-green-500' : ''
                }`}
              >
                <div className={`${sub.color} border-b-4 border-black p-6 flex items-center justify-center relative`}>
                  <Icon className="w-12 h-12 text-black" />
                  {isActive && (
                    <div className="absolute top-2 right-2 bg-green-500 border-2 border-black p-1">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{sub.name}</h3>
                  
                  <div className="space-y-2 mb-6">
                    {sub.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => setSubscription(sub.status, sub.plan)}
                    disabled={updating !== null || isActive}
                    className={`w-full ${sub.color} text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold`}
                  >
                    {updating === sub.status ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
                        Updating...
                      </>
                    ) : isActive ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Active Now
                      </>
                    ) : (
                      'Switch to This'
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-amber-50 border-4 border-amber-600 p-6">
          <p className="text-sm text-slate-700">
            <strong>Testing Instructions:</strong> Click any tier button to instantly switch your subscription status. 
            After switching, refresh your browser to see the changes reflected throughout the app. Test each tier to 
            verify AI Tutor access, practice exam limits, and premium features work correctly.
          </p>
        </div>
      </main>
    </div>
  );
}