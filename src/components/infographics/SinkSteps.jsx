import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SinkSteps() {
  const steps = [
    { num: 1, title: "Scrape", desc: "Remove food debris", color: "bg-slate-500" },
    { num: 2, title: "Wash", desc: "Warm water + detergent (110°F)", color: "bg-amber-500" },
    { num: 3, title: "Rinse", desc: "Clean water to remove soap", color: "bg-blue-500" },
    { num: 4, title: "Sanitize", desc: "Chemical or hot water (171°F)", color: "bg-green-500" },
    { num: 5, title: "Air Dry", desc: "Never use towels!", color: "bg-teal-500" }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-6 md:p-8 text-white">
      {/* Header Image */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden border-4 border-black">
        <img 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80"
          alt="Three-compartment commercial sink"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center border-2 border-white backdrop-blur">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Sink Success</h3>
            <p className="text-purple-200 text-sm">3-Compartment Sink Process</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-2 md:gap-1">
        {steps.map((step, index) => (
          <React.Fragment key={step.num}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              className="bg-white/10 backdrop-blur rounded-xl p-4 text-center flex-1 min-w-[100px]"
            >
              <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center mx-auto mb-2 font-bold text-lg`}>
                {step.num}
              </div>
              <h4 className="font-semibold text-sm">{step.title}</h4>
              <p className="text-xs text-purple-200 mt-1">{step.desc}</p>
            </motion.div>
            
            {index < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-purple-300 flex-shrink-0 hidden md:block" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <p className="text-xs text-purple-200">Chlorine</p>
          <p className="font-medium">50-99 ppm</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <p className="text-xs text-purple-200">Quat</p>
          <p className="font-medium">200-400 ppm</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <p className="text-xs text-purple-200">Iodine</p>
          <p className="font-medium">12.5-25 ppm</p>
        </div>
      </div>
    </div>
  );
}