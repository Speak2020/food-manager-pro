import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, DollarSign, Users, Building2, Scale } from 'lucide-react';

export default function OutbreakCost() {
  const costs = [
    { icon: Scale, label: "Lawsuits", value: "$75,000+", desc: "Average per outbreak" },
    { icon: Users, label: "Lost Customers", value: "60%", desc: "Won't return after outbreak" },
    { icon: Building2, label: "Business Closure", value: "1 in 10", desc: "Never reopen" },
    { icon: DollarSign, label: "Fines", value: "$10,000+", desc: "Health code violations" }
  ];

  return (
    <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl p-6 md:p-8 text-white">
      {/* Header Image */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden border-4 border-black">
        <img 
          src="https://images.unsplash.com/photo-1505935428862-770b6f24f629?w=800&q=80"
          alt="Empty restaurant due to outbreak"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center border-2 border-white backdrop-blur">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">The Cost of a Sick Customer</h3>
            <p className="text-red-100 text-sm">Why food safety is non-negotiable</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {costs.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="bg-white/10 backdrop-blur rounded-xl p-4"
          >
            <item.icon className="w-8 h-8 text-red-200 mb-2" />
            <div className="text-2xl font-bold">{item.value}</div>
            <div className="font-medium text-sm">{item.label}</div>
            <div className="text-xs text-red-200 mt-1">{item.desc}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white/10 rounded-xl">
        <h4 className="font-semibold mb-2">The Ripple Effect of One Outbreak:</h4>
        <div className="flex items-center gap-2 text-sm">
          <span className="bg-white/20 px-2 py-1 rounded">Illness</span>
          <span>→</span>
          <span className="bg-white/20 px-2 py-1 rounded">Investigation</span>
          <span>→</span>
          <span className="bg-white/20 px-2 py-1 rounded">Closure</span>
          <span>→</span>
          <span className="bg-white/20 px-2 py-1 rounded">Media</span>
          <span>→</span>
          <span className="bg-white/20 px-2 py-1 rounded">Ruin</span>
        </div>
      </div>
    </div>
  );
}