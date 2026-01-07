import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, MapPin, Droplets, ThermometerSun, 
  Users, Award, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const FACILITY_FEATURES = [
  {
    icon: Droplets,
    title: 'Professional 3-Compartment Sink',
    description: 'Industry-standard wash, rinse, and sanitize stations with proper labels and test kits',
    color: 'bg-sky-400'
  },
  {
    icon: ThermometerSun,
    title: 'Commercial-Grade Equipment',
    description: 'Professional ranges, ovens, and prep surfaces identical to what you\'ll use in the field',
    color: 'bg-[#5B21B6]'
  },
  {
    icon: Users,
    title: 'Hands-On Training Space',
    description: 'Spacious facility designed for practical, real-world food safety training',
    color: 'bg-green-500'
  },
  {
    icon: Award,
    title: 'ServSafe Certified Environment',
    description: 'Every detail meets or exceeds ServSafe Manager certification standards',
    color: 'bg-amber-500'
  }
];

export default function TrainingFacility() {
  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-gradient-to-r from-[#5B21B6] to-purple-600 text-white border-b-4 border-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/5e23e8639_IMG_0917.jpg"
            alt="Training Kitchen"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-6 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <MapPin className="w-6 h-6 text-[#5B21B6]" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Our Training Facility</h1>
              <p className="text-purple-100">Professional kitchen where you'll apply what you learn</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
        >
          <div className="p-6 md:p-8 bg-gradient-to-br from-purple-50 to-sky-50">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-[#5B21B6]" />
              <h2 className="text-2xl font-bold text-slate-800">State-of-the-Art Training Kitchen</h2>
            </div>
            <p className="text-slate-600 mb-6 max-w-3xl">
              At Speak Life Learning Academy, we believe in hands-on training in a real professional kitchen environment. 
              Our facility is designed to mirror the conditions you'll face in the field, giving you practical experience 
              alongside your online study materials.
            </p>
          </div>
        </motion.div>

        {/* Kitchen Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/a21cc14d2_IMG_0918.jpg"
              alt="3-Compartment Sink Station"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 border-t-4 border-black">
              <h3 className="font-bold text-lg mb-2">Sanitation Station</h3>
              <p className="text-sm text-slate-600">
                Practice the 5-step warewashing process on our professional 3-compartment sink system, 
                complete with proper labels and sanitation test kits.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/5e23e8639_IMG_0917.jpg"
              alt="Commercial Kitchen Space"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 border-t-4 border-black">
              <h3 className="font-bold text-lg mb-2">Prep & Cooking Area</h3>
              <p className="text-sm text-slate-600">
                Train on commercial-grade equipment including professional ranges, prep tables, and all 
                the tools you'll use in a real food service operation.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Facility Features */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-6">What Makes Our Facility Special</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACILITY_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${feature.color} border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-600">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Virtual Practice Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h2 className="text-xl font-bold mb-4">Practice Virtually, Apply In-Person</h2>
          <p className="text-slate-600 mb-6">
            Before you step into our facility, practice with our interactive virtual tools that simulate 
            the exact equipment and processes you'll use in our kitchen.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to={createPageUrl('TempChecker')}>
              <Button className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                <ThermometerSun className="w-4 h-4 mr-2" />
                Temp Checker
              </Button>
            </Link>
            
            <Link to={createPageUrl('SmartFridge')}>
              <Button className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                Smart Fridge
              </Button>
            </Link>
            
            <Link to={createPageUrl('SanitationStation')}>
              <Button className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                <Droplets className="w-4 h-4 mr-2" />
                Sanitation
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Location Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-gradient-to-r from-[#5B21B6] to-purple-600 border-4 border-black p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-start gap-4">
            <MapPin className="w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-xl mb-2">Speak Life Learning Academy</h3>
              <p className="text-purple-100 mb-4">
                Our facility is open for scheduled training sessions and practice labs. 
                Contact us to arrange your hands-on training time as you progress through the curriculum.
              </p>
              <Button className="bg-white text-[#5B21B6] hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                Schedule Training Visit
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}