import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ThermometerSun, Snowflake, Flame } from 'lucide-react';

export default function TemperatureDangerZone() {
  const temperatures = [
    { temp: "212°F", label: "Boiling", color: "bg-red-600", icon: Flame },
    { temp: "165°F", label: "Poultry, Reheating", color: "bg-orange-500" },
    { temp: "155°F", label: "Ground Meat", color: "bg-orange-400" },
    { temp: "145°F", label: "Whole Cuts, Fish, Eggs", color: "bg-orange-300" },
    { temp: "135°F", label: "Hot Holding Minimum", color: "bg-amber-400", divider: true },
    { temp: "DANGER", label: "ZONE", color: "bg-red-500", danger: true, icon: AlertTriangle },
    { temp: "41°F", label: "Cold Storage Maximum", color: "bg-sky-400", divider: true },
    { temp: "32°F", label: "Freezing", color: "bg-blue-500", icon: Snowflake },
    { temp: "0°F", label: "Frozen Storage", color: "bg-blue-700" }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 md:p-8">
      {/* Header Image */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden border-4 border-black">
        <img 
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
          alt="Food thermometer checking temperature"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center border-2 border-white backdrop-blur">
            <ThermometerSun className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Temperature Roadmap</h3>
            <p className="text-slate-300 text-sm">Critical temperatures for food safety</p>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Thermometer visual */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-700 rounded-full" />
        
        <div className="space-y-1">
          {temperatures.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative pl-16 py-3 ${item.danger ? 'py-8' : ''}`}
            >
              {/* Temperature marker */}
              <div className={`absolute left-4 w-5 h-5 rounded-full ${item.color} border-4 border-slate-800 ${item.danger ? 'w-6 h-6 animate-pulse' : ''}`} />
              
              {item.divider && (
                <div className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-slate-600 -mx-6" />
              )}
              
              <div className={`flex items-center gap-4 ${item.danger ? 'bg-red-500/20 -mx-4 px-4 py-4 rounded-xl border border-red-500/30' : ''}`}>
                {item.icon && (
                  <item.icon className={`w-5 h-5 ${item.danger ? 'text-red-400' : 'text-slate-400'}`} />
                )}
                <div>
                  <div className={`font-bold ${item.danger ? 'text-red-400 text-2xl' : 'text-white text-lg'}`}>
                    {item.temp}
                  </div>
                  <div className={`text-sm ${item.danger ? 'text-red-300' : 'text-slate-400'}`}>
                    {item.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-red-500/10 rounded-xl border border-red-500/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 font-medium text-sm">Danger Zone: 41°F - 135°F</p>
            <p className="text-slate-400 text-xs mt-1">Bacteria multiply rapidly in this range. Food should not remain in the danger zone for more than 4 hours total.</p>
          </div>
        </div>
      </div>
    </div>
  );
}