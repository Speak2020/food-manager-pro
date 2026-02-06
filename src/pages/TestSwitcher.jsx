import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Crown, Clock, ChefHat, Sparkles, Check } from 'lucide-react';

export default function TestSwitcher() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const userData = await base44.auth.me();
      setUser(userData);
    } catch (e) {
      console.error('Failed to fetch user:', e);
    } finally {
      setLoading(false);
    }
  };

  const switchTier = async (status, plan = null) => {
    setUpdating(true);
    try {
      const updateData = {
        subscription_status: status,
        subscription_plan: plan
      };
      
      await base44.auth.updateMe(updateData);
      await fetchUser();
      alert(`✓ Switched to ${plan || status} mode`);
    } catch (e) {
      alert('Failed to update subscription: ' + e.message);
    } finally {
      setUpdating(false);
    }
  };

  const tiers = [
    {
      id: 'none',
      name: 'No Access',
      description: 'Test locked state',
      icon: Clock,
      color: 'bg-slate-200',
      action: () => switchTier(null, null),
      status: null,
      plan: null
    },
    {
      id: 'trial',
      name: 'Trial (3 queries/day)',
      description: 'Test trial limitations',
      icon: Clock,
      color: 'bg-sky-400',
      action: () => switchTier('trial', null),
      status: 'trial',
      plan: null
    },
    {
      id: 'lifetime_basic',
      name: 'Lifetime Basic',
      description: 'No AI access',
      icon: ChefHat,
      color: 'bg-slate-400',
      action: () => switchTier('active', 'lifetime_basic'),
      status: 'active',
      plan: 'lifetime_basic'
    },
    {
      id: 'monthly',
      name: 'Monthly Premium',
      description: 'Full AI access (25/day)',
      icon: Sparkles,
      color: 'bg-purple-400',
      action: () => switchTier('active', 'monthly'),
      status: 'active',
      plan: 'monthly'
    },
    {
      id: 'lifetime',
      name: 'Lifetime Premium',
      description: 'Full AI access (25/day)',
      icon: Crown,
      color: 'bg-amber-400',
      action: () => switchTier('active', 'lifetime'),
      status: 'active',
      plan: 'lifetime'
    }
  ];

  const currentTier = tiers.find(
    t => t.status === user?.data?.subscription_status && t.plan === user?.data?.subscription_plan
  ) || tiers[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100 p-6">
      <div className="max-w-4xl mx-auto">
        <Link to={createPageUrl('Home')}>
          <Button variant="outline" className="mb-6 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">🧪 Test Mode Switcher</h1>
          <p className="text-slate-600 mb-4">
            Quickly switch between subscription tiers to test all access levels
          </p>
          
          <div className="bg-amber-50 border-2 border-amber-600 p-4 mb-6">
            <p className="text-sm text-amber-900">
              <strong>Current Status:</strong> {currentTier.name}
            </p>
            <p className="text-xs text-amber-800 mt-1">
              Email: {user?.email}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tiers.map((tier) => {
              const Icon = tier.icon;
              const isCurrent = tier.id === currentTier.id;

              return (
                <button
                  key={tier.id}
                  onClick={tier.action}
                  disabled={updating || isCurrent}
                  className={`${tier.color} border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left relative`}
                >
                  {isCurrent && (
                    <div className="absolute top-2 right-2 bg-green-500 border-2 border-black p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <Icon className="w-8 h-8 mb-3 text-black" />
                  <h3 className="font-bold text-lg text-black mb-1">{tier.name}</h3>
                  <p className="text-sm text-black/70">{tier.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6">
          <h2 className="font-bold text-xl text-slate-800 mb-4">Testing Checklist</h2>
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 border-2 border-black mt-0.5 flex-shrink-0" />
              <span><strong>No Access:</strong> Should redirect to pricing page</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 border-2 border-black mt-0.5 flex-shrink-0" />
              <span><strong>Trial:</strong> AI Tutor shows 3 queries/day limit</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 border-2 border-black mt-0.5 flex-shrink-0" />
              <span><strong>Lifetime Basic:</strong> AI Tutor shows upgrade prompt</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 border-2 border-black mt-0.5 flex-shrink-0" />
              <span><strong>Monthly/Lifetime Premium:</strong> Full AI Tutor access (25 queries/day)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}