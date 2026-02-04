import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export default function CoolingMethods() {
  const methods = [
    {
      icon: '🍽️',
      title: 'Shallow Pans',
      description: 'Use pans 2-4 inches deep for maximum heat transfer'
    },
    {
      icon: '✂️',
      title: 'Smaller Portions',
      description: 'Divide large batches into smaller, thinner portions'
    },
    {
      icon: '❄️',
      title: 'Rapid Cooling Equipment',
      description: 'Blast chillers or tumble chillers speed cooling'
    },
    {
      icon: '🧊',
      title: 'Ice Water Bath',
      description: 'Stir food in container placed in ice water bath'
    },
    {
      icon: '📦',
      title: 'Heat Transfer Containers',
      description: 'Use metal containers that facilitate heat transfer'
    },
    {
      icon: '🧊',
      title: 'Ice as Ingredient',
      description: 'Add ice directly to food (soups, stocks, sauces)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* FDA Header with Image */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 border-4 border-black overflow-hidden">
        <div className="relative h-48">
          <img 
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&q=80"
            alt="Professional kitchen food cooling"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/95 to-blue-900/70" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <img 
                src="https://www.fda.gov/themes/custom/preview/assets/img/FDA-logo.png" 
                alt="FDA Logo"
                className="h-8 w-auto bg-white p-1 border-2 border-white"
              />
              <h2 className="text-2xl font-bold">FDA Food Code: Proper Cooling Methods</h2>
            </div>
            <p className="text-blue-100 text-sm">Section 3-501.15 - Cooling Time/Temperature Control for Safety Foods</p>
          </div>
        </div>
      </div>

      {/* Two-Stage Cooling Visual */}
      <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Thermometer className="w-6 h-6 text-red-500" />
          Two-Stage Cooling Process
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Stage 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-red-100 to-orange-100 border-4 border-black p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl font-bold text-red-700">STAGE 1</span>
              <Clock className="w-8 h-8 text-red-600" />
            </div>
            <div className="space-y-3">
              <div className="bg-white border-2 border-black p-3">
                <p className="text-sm text-slate-600 mb-1">From:</p>
                <p className="text-3xl font-bold text-red-600">135°F</p>
                <p className="text-xs text-slate-500">(57°C)</p>
              </div>
              <div className="text-center">
                <AlertTriangle className="w-6 h-6 text-amber-600 mx-auto" />
              </div>
              <div className="bg-white border-2 border-black p-3">
                <p className="text-sm text-slate-600 mb-1">To:</p>
                <p className="text-3xl font-bold text-orange-600">70°F</p>
                <p className="text-xs text-slate-500">(21°C)</p>
              </div>
            </div>
            <div className="mt-4 bg-red-600 border-2 border-black p-3 text-white text-center">
              <p className="font-bold text-xl">Within 2 HOURS</p>
              <p className="text-xs">Rapid Cool Phase</p>
            </div>
          </motion.div>

          {/* Stage 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-100 to-sky-100 border-4 border-black p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl font-bold text-blue-700">STAGE 2</span>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <div className="space-y-3">
              <div className="bg-white border-2 border-black p-3">
                <p className="text-sm text-slate-600 mb-1">From:</p>
                <p className="text-3xl font-bold text-orange-600">70°F</p>
                <p className="text-xs text-slate-500">(21°C)</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-6 h-6 text-green-600 mx-auto" />
              </div>
              <div className="bg-white border-2 border-black p-3">
                <p className="text-sm text-slate-600 mb-1">To:</p>
                <p className="text-3xl font-bold text-blue-600">41°F</p>
                <p className="text-xs text-slate-500">(5°C or lower)</p>
              </div>
            </div>
            <div className="mt-4 bg-blue-600 border-2 border-black p-3 text-white text-center">
              <p className="font-bold text-xl">Within 4 HOURS</p>
              <p className="text-xs">After Stage 1</p>
            </div>
          </motion.div>
        </div>

        <div className="bg-amber-100 border-4 border-amber-600 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-amber-900 mb-1">Total Time: 6 Hours Maximum</p>
              <p className="text-sm text-amber-800">
                If 70°F is reached before 2 hours, you have the remaining time to reach 41°F or less.
                <span className="block mt-1 font-bold">Keep food out of the Temperature Danger Zone (41°F - 135°F)!</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Approved Cooling Methods */}
      <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-bold mb-4">FDA-Approved Cooling Methods</h3>
        <p className="text-sm text-slate-600 mb-6">
          Section 3-501.15: Use one or more of the following methods to assist with cooling TCS foods
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-sky-50 border-3 border-sky-300 p-4 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="text-4xl mb-3">{method.icon}</div>
              <h4 className="font-bold text-slate-800 mb-2">{method.title}</h4>
              <p className="text-sm text-slate-600">{method.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Additional Requirements */}
      <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-bold mb-4">Container Placement Requirements</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 border-2 border-green-300">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
            <p className="text-sm">
              <span className="font-bold">Arrange containers</span> to provide maximum heat transfer through container walls
            </p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-green-50 border-2 border-green-300">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
            <p className="text-sm">
              <span className="font-bold">Loosely cover or leave uncovered</span> (if protected from overhead contamination) during cooling to facilitate heat transfer
            </p>
          </div>
        </div>
      </div>

      {/* Why It Matters */}
      <div className="bg-red-100 border-4 border-red-600 p-6">
        <h3 className="text-xl font-bold mb-3 text-red-900">Why Proper Cooling Matters</h3>
        <p className="text-red-800 mb-3">
          Improper cooling is one of the <span className="font-bold">top contributors to foodborne illness</span>. 
          When TCS foods remain in the Temperature Danger Zone too long, bacteria and pathogens multiply rapidly.
        </p>
        <div className="bg-white border-2 border-red-400 p-4">
          <p className="text-sm font-bold text-red-900">
            Following FDA Food Code cooling guidelines prevents pathogen growth and protects public health.
          </p>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-slate-100 border-4 border-black p-4">
        <h4 className="font-bold text-sm mb-2">📚 Additional FDA Resources:</h4>
        <ul className="text-xs space-y-1 text-slate-700">
          <li>• FDA Food Code 2022: Complete Guidelines</li>
          <li>• Retail Food Protection Industry Educational Materials</li>
          <li>• CDC Food Cooling Practice Improvements</li>
          <li>• Job Aid: Time and Temperature Control for Safety Foods</li>
        </ul>
      </div>
    </div>
  );
}