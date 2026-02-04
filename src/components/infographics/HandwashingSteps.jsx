import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock } from 'lucide-react';

export default function HandwashingSteps() {
  const steps = [
    { num: 1, title: "Wet", desc: "Warm water (100°F+)", icon: "💧" },
    { num: 2, title: "Soap", desc: "Apply enough soap", icon: "🧴" },
    { num: 3, title: "Scrub", desc: "10-15 seconds, between fingers", icon: "🙌" },
    { num: 4, title: "Nails", desc: "Clean under fingernails", icon: "✋" },
    { num: 5, title: "Rinse", desc: "Clean running water", icon: "💦" },
    { num: 6, title: "Dry", desc: "Single-use paper towel", icon: "🧻" }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-6 md:p-8 text-white">
      {/* Header Image */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden border-4 border-black">
        <img 
          src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
          alt="Handwashing at commercial sink"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center border-2 border-white backdrop-blur">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">The 20-Second Scrub</h3>
            <p className="text-blue-100 text-sm">Proper handwashing technique</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur rounded-xl p-4 text-center"
          >
            <div className="text-3xl mb-2">{step.icon}</div>
            <div className="w-8 h-8 rounded-full bg-white text-blue-600 font-bold flex items-center justify-center mx-auto mb-2">
              {step.num}
            </div>
            <h4 className="font-semibold">{step.title}</h4>
            <p className="text-xs text-blue-100 mt-1">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 bg-white/10 rounded-xl py-3">
        <Clock className="w-5 h-5" />
        <span className="font-medium">Total Time: ~20 seconds</span>
      </div>

      <div className="mt-4 text-sm text-blue-100 text-center">
        <strong>When to wash:</strong> Before work • After restroom • After touching raw food • After touching face/hair
      </div>
    </div>
  );
}