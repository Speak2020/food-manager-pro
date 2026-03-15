import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Landing() {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to Pricing page
    navigate(createPageUrl('Pricing'), { replace: true });
  }, [navigate]);
  
  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
    </div>
  );
}