import React from 'react';
import { motion } from 'framer-motion';
import { Refrigerator, ChevronDown } from 'lucide-react';

export default function FridgePyramid() {
  const shelves = [
    {
      level: 1,
      name: "Ready-to-Eat Foods",
      examples: "Salads, cooked foods, deli meats",
      temp: "No cooking needed",
      color: "from-emerald-400 to-emerald-500",
      bgColor: "bg-emerald-50"
    },
    {
      level: 2,
      name: "Seafood",
      examples: "Fish, shellfish, shrimp",
      temp: "Cook to 145°F",
      color: "from-sky-400 to-sky-500",
      bgColor: "bg-sky-50"
    },
    {
      level: 3,
      name: "Whole Cuts of Meat",
      examples: "Beef steaks, pork chops, lamb",
      temp: "Cook to 145°F",
      color: "from-orange-400 to-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      level: 4,
      name: "Ground Meat",
      examples: "Ground beef, pork, turkey",
      temp: "Cook to 155°F",
      color: "from-amber-400 to-amber-500",
      bgColor: "bg-amber-50"
    },
    {
      level: 5,
      name: "Raw Poultry",
      examples: "Chicken, turkey, duck",
      temp: "Cook to 165°F",
      color: "from-red-400 to-red-500",
      bgColor: "bg-red-50"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl p-6 md:p-8">
      {/* Header Image */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden border-4 border-black">
        <img 
          src="https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=800&q=80"
          alt="Commercial refrigerator organization"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center border-2 border-white">
            <Refrigerator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">The Fridge Pyramid</h3>
            <p className="text-white/90 text-sm">Store by cooking temperature - highest temp at bottom</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-inner border-4 border-slate-300">
        <div className="space-y-2">
          {shelves.map((shelf, index) => (
            <motion.div
              key={shelf.level}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              className={`${shelf.bgColor} rounded-xl p-4 relative overflow-hidden`}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${shelf.color}`} />
              
              <div className="flex items-center justify-between ml-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${shelf.color} text-white text-xs flex items-center justify-center font-bold`}>
                      {shelf.level}
                    </span>
                    <h4 className="font-semibold text-slate-800">{shelf.name}</h4>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 ml-8">{shelf.examples}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${shelf.color} text-white`}>
                    {shelf.temp}
                  </span>
                </div>
              </div>
              
              {index < shelves.length - 1 && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-10">
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <p className="text-sm text-blue-700">
          <strong>Why this order?</strong> If juices drip from higher shelves, the food below will be cooked to a higher temperature, killing any potential contamination.
        </p>
      </div>
    </div>
  );
}