import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const UserNotRegisteredError = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-sky-100">
      <div className="max-w-lg w-full p-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mx-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <ShoppingCart className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Get Access to Food Manager Pro</h1>
          <p className="text-slate-600 mb-8">
            You've successfully created an account! Now get lifetime access to our complete ServSafe Manager training program.
          </p>
          
          <div className="bg-gradient-to-br from-[#2E0854] to-[#1e1b4b] border-4 border-black p-6 mb-6">
            <div className="text-white mb-4">
              <p className="text-2xl font-bold mb-1">Just $27</p>
              <p className="text-sm text-purple-200">One-time payment • Lifetime access</p>
            </div>
            <div className="space-y-2 text-sm text-left text-white">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-400 border border-black flex items-center justify-center flex-shrink-0">
                  <span className="text-black text-xs">✓</span>
                </div>
                <span>Full 5-week curriculum</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-400 border border-black flex items-center justify-center flex-shrink-0">
                  <span className="text-black text-xs">✓</span>
                </div>
                <span>40-question practice exams</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-400 border border-black flex items-center justify-center flex-shrink-0">
                  <span className="text-black text-xs">✓</span>
                </div>
                <span>Smart kitchen tools</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-400 border border-black flex items-center justify-center flex-shrink-0">
                  <span className="text-black text-xs">✓</span>
                </div>
                <span>Offline study mode</span>
              </div>
            </div>
          </div>

          <Link to={createPageUrl('Pricing')}>
            <Button className="w-full bg-amber-400 hover:bg-amber-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6 mb-4">
              Get Lifetime Access
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>

          <p className="text-xs text-slate-500">
            ✓ Secure checkout • ✓ Instant access • ✓ Money-back guarantee
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;