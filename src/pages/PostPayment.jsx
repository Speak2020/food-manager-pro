import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';

export default function PostPayment() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is already logged in (e.g. they had an existing account)
    const checkAuth = async () => {
      try {
        const user = await base44.auth.me();
        setIsLoggedIn(true);
        // Already logged in and has active subscription — go to Intro or Home
        if (user.onboarding_completed) {
          window.location.href = createPageUrl('Home');
        } else {
          window.location.href = createPageUrl('Intro');
        }
      } catch {
        // Not logged in — show the post-payment instructions
        setIsLoggedIn(false);
      } finally {
        setIsCheckingAuth(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = () => {
    // After login, come back to PostPayment so the auth check redirects them correctly
    base44.auth.redirectToLogin(createPageUrl('PostPayment'));
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-sky-100 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-slate-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg w-full"
      >
        {/* Success Banner */}
        <div className="bg-green-400 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 mb-6 text-center">
          <CheckCircle className="w-16 h-16 mx-auto mb-3 text-black" />
          <h1 className="text-3xl font-bold text-black mb-2">Payment Successful! 🎉</h1>
          <p className="text-black font-medium">Welcome to Food Manager Pro</p>
        </div>

        {/* Instructions Card */}
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Next Step: Create Your Account</h2>

          {/* Step list */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-4 bg-amber-50 border-2 border-amber-400">
              <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center font-bold text-black flex-shrink-0">1</div>
              <div>
                <p className="font-bold text-slate-800">Click "Sign In" below</p>
                <p className="text-sm text-slate-600">Click the button below and enter the email you used at checkout. We'll send you a one-time code to sign in.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-sky-50 border-2 border-sky-400">
              <div className="w-8 h-8 bg-sky-400 border-2 border-black flex items-center justify-center font-bold text-black flex-shrink-0">2</div>
              <div>
                <p className="font-bold text-slate-800">Enter the code from your email</p>
                <p className="text-sm text-slate-600">Check your inbox for a sign-in code and enter it on the login screen to access your account.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-purple-50 border-2 border-purple-400">
              <div className="w-8 h-8 bg-purple-400 border-2 border-black flex items-center justify-center font-bold text-black flex-shrink-0">3</div>
              <div>
                <p className="font-bold text-slate-800">Start learning!</p>
                <p className="text-sm text-slate-600">You'll get a quick welcome tour, then go straight to your dashboard.</p>
              </div>
            </div>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full bg-[#2E0854] hover:bg-[#4C1D95] text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-bold text-lg py-6"
          >
            <Mail className="w-5 h-5 mr-2" />
            Sign In / Activate Account
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          <p className="text-center text-sm text-slate-500 mt-4">
            Didn't get an email? Check your spam folder or{' '}
            <a href="mailto:support@speaklifelearning.com" className="text-[#2E0854] underline font-medium">
              contact support
            </a>
          </p>
        </div>

        {/* Branding */}
        <p className="text-center text-sm text-slate-500 mt-4">
          Powered by <span className="font-bold text-slate-700">Speak Life Learning Academy</span>
        </p>
      </motion.div>
    </div>
  );
}