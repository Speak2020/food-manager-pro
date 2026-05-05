import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

export default function Landing() {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);
  
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await base44.auth.me();
        // User is authenticated — send to Intro if not onboarded, else Home
        if (user.onboarding_completed) {
          navigate(createPageUrl('Home'), { replace: true });
        } else {
          navigate(createPageUrl('Intro'), { replace: true });
        }
      } catch (error) {
        // Not authenticated, redirect to login
        navigate(createPageUrl('Home'), { replace: true });
      }
    };
    
    checkAuth();
  }, [navigate]);
  
  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
    </div>
  );
}