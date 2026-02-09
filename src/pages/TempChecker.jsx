import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ThermometerSun, AlertTriangle, CheckCircle, 
  Flame, Snowflake, Calculator
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Temperature Safety Functions
const DANGER_ZONE = { MIN: 41, MAX: 135 };
const TEMP_LIMITS = {
  POULTRY: { temp: 165, time: 1, label: "Poultry, Stuffing, Reheated Foods" },
  GROUND_MEAT: { temp: 155, time: 17, label: "Ground Meats" },
  SEAFOOD: { temp: 145, time: 15, label: "Seafood" },
  WHOLE_CUTS: { temp: 145, time: 15, label: "Whole Cuts (Beef, Pork, Lamb)" },
  HOT_HOLDING: { temp: 135, label: "Hot Holding" },
  COLD_HOLDING: { temp: 41, label: "Cold Holding" },
  REHEATING: { temp: 165, time: 120, label: "Reheating (within 2 hours)" }
};

const checkDangerZone = (temperature) => {
  if (temperature >= DANGER_ZONE.MIN && temperature <= DANGER_ZONE.MAX) {
    return {
      isDangerous: true,
      status: 'HAZARDOUS',
      message: `⚠️ DANGER ZONE: ${temperature}°F is within the Temperature Danger Zone (${DANGER_ZONE.MIN}°F - ${DANGER_ZONE.MAX}°F). Bacteria multiply rapidly in this range.`,
      zone: 'danger',
      recommendation: 'Food should not remain in this temperature range for more than 4 hours total.'
    };
  } else if (temperature < DANGER_ZONE.MIN) {
    return {
      isDangerous: false,
      status: 'SAFE - COLD',
      message: `✓ SAFE: ${temperature}°F is below the Danger Zone. Suitable for cold storage.`,
      zone: 'cold_safe',
      recommendation: 'Maintain cold TCS foods at 41°F or lower.'
    };
  } else {
    return {
      isDangerous: false,
      status: 'SAFE - HOT',
      message: `✓ SAFE: ${temperature}°F is above the Danger Zone. Suitable for hot holding.`,
      zone: 'hot_safe',
      recommendation: 'Maintain hot TCS foods at 135°F or higher.'
    };
  }
};

const validateCookingTemp = (foodType, temperature) => {
  const limits = {
    poultry: TEMP_LIMITS.POULTRY,
    ground_meat: TEMP_LIMITS.GROUND_MEAT,
    seafood: TEMP_LIMITS.SEAFOOD,
    whole_cuts: TEMP_LIMITS.WHOLE_CUTS,
    reheated: TEMP_LIMITS.REHEATING
  };

  const limit = limits[foodType];
  if (!limit) return { isValid: false, status: 'UNKNOWN', message: 'Unknown food type.' };

  const isSafe = temperature >= limit.temp;
  return {
    isValid: isSafe,
    status: isSafe ? 'SAFE' : 'UNSAFE',
    message: isSafe 
      ? `✓ SAFE: ${temperature}°F meets the minimum requirement of ${limit.temp}°F for ${limit.label}.`
      : `✗ UNSAFE: ${temperature}°F is below the required ${limit.temp}°F for ${limit.label}. Continue cooking.`,
    requiredTemp: limit.temp,
    difference: temperature - limit.temp,
    foodCategory: limit.label
  };
};

const validateColdHolding = (temperature) => {
  const isSafe = temperature <= TEMP_LIMITS.COLD_HOLDING.temp;
  return {
    isValid: isSafe,
    status: isSafe ? 'SAFE' : 'UNSAFE',
    message: isSafe
      ? `✓ SAFE: ${temperature}°F is at or below the maximum ${TEMP_LIMITS.COLD_HOLDING.temp}°F for cold holding.`
      : `✗ UNSAFE: ${temperature}°F exceeds the maximum ${TEMP_LIMITS.COLD_HOLDING.temp}°F for cold holding. Food is in the Danger Zone.`,
    maxTemp: TEMP_LIMITS.COLD_HOLDING.temp,
    difference: TEMP_LIMITS.COLD_HOLDING.temp - temperature
  };
};

const validateHotHolding = (temperature) => {
  const isSafe = temperature >= TEMP_LIMITS.HOT_HOLDING.temp;
  return {
    isValid: isSafe,
    status: isSafe ? 'SAFE' : 'UNSAFE',
    message: isSafe
      ? `✓ SAFE: ${temperature}°F meets the minimum ${TEMP_LIMITS.HOT_HOLDING.temp}°F for hot holding.`
      : `✗ UNSAFE: ${temperature}°F is below the required ${TEMP_LIMITS.HOT_HOLDING.temp}°F for hot holding. Food is in the Danger Zone.`,
    minTemp: TEMP_LIMITS.HOT_HOLDING.temp,
    difference: temperature - TEMP_LIMITS.HOT_HOLDING.temp
  };
};

const validateCooling = (coolingData) => {
  const { stage1Time, stage1StartTemp, stage1EndTemp, stage2Time, stage2EndTemp } = coolingData;
  const stage1Valid = stage1StartTemp === 135 && stage1EndTemp <= 70 && stage1Time <= 120;
  const stage2Valid = stage1EndTemp <= 70 && stage2EndTemp <= 41 && stage2Time <= 240;
  const totalTime = stage1Time + stage2Time;
  
  return {
    isValid: stage1Valid && stage2Valid,
    stage1: {
      isValid: stage1Valid,
      message: stage1Valid
        ? `✓ Stage 1 Complete: Cooled from ${stage1StartTemp}°F to ${stage1EndTemp}°F in ${stage1Time} minutes (≤2 hours required)`
        : `✗ Stage 1 Failed: Must cool from 135°F to 70°F within 2 hours. Current: ${stage1Time} minutes.`
    },
    stage2: {
      isValid: stage2Valid,
      message: stage2Valid
        ? `✓ Stage 2 Complete: Cooled from ${stage1EndTemp}°F to ${stage2EndTemp}°F in ${stage2Time} minutes (≤4 hours required)`
        : `✗ Stage 2 Failed: Must cool from 70°F to 41°F within 4 hours. Current: ${stage2Time} minutes.`
    },
    totalTime,
    overallMessage: (stage1Valid && stage2Valid)
      ? `✓ SAFE: Cooling process completed successfully in ${totalTime} minutes (≤6 hours total).`
      : `✗ UNSAFE: Cooling process failed. Food must be discarded.`
  };
};

export default function TempChecker() {
  const [dangerZoneTemp, setDangerZoneTemp] = useState('');
  const [dangerZoneResult, setDangerZoneResult] = useState(null);

  const [cookingFood, setCookingFood] = useState('poultry');
  const [cookingTemp, setCookingTemp] = useState('');
  const [cookingResult, setCookingResult] = useState(null);

  const [coldTemp, setColdTemp] = useState('');
  const [coldResult, setColdResult] = useState(null);

  const [hotTemp, setHotTemp] = useState('');
  const [hotResult, setHotResult] = useState(null);

  const [coolingData, setCoolingData] = useState({
    stage1Time: '',
    stage1StartTemp: '135',
    stage1EndTemp: '',
    stage2Time: '',
    stage2EndTemp: ''
  });
  const [coolingResult, setCoolingResult] = useState(null);

  const handleDangerZoneCheck = () => {
    const temp = parseFloat(dangerZoneTemp);
    if (!isNaN(temp)) {
      setDangerZoneResult(checkDangerZone(temp));
    }
  };

  const handleCookingCheck = () => {
    const temp = parseFloat(cookingTemp);
    if (!isNaN(temp)) {
      setCookingResult(validateCookingTemp(cookingFood, temp));
    }
  };

  const handleColdCheck = () => {
    const temp = parseFloat(coldTemp);
    if (!isNaN(temp)) {
      setColdResult(validateColdHolding(temp));
    }
  };

  const handleHotCheck = () => {
    const temp = parseFloat(hotTemp);
    if (!isNaN(temp)) {
      setHotResult(validateHotHolding(temp));
    }
  };

  const handleCoolingCheck = () => {
    const data = {
      stage1Time: parseFloat(coolingData.stage1Time),
      stage1StartTemp: parseFloat(coolingData.stage1StartTemp),
      stage1EndTemp: parseFloat(coolingData.stage1EndTemp),
      stage2Time: parseFloat(coolingData.stage2Time),
      stage2EndTemp: parseFloat(coolingData.stage2EndTemp)
    };
    
    if (Object.values(data).every(val => !isNaN(val))) {
      setCoolingResult(validateCooling(data));
    }
  };

  const ResultCard = ({ result, icon: Icon }) => {
    if (!result) return null;

    const isDangerous = result.status === 'HAZARDOUS' || result.status === 'UNSAFE';
    const bgColor = isDangerous
      ? 'bg-white dark:bg-slate-700' 
      : result.zone === 'cold_safe' 
      ? 'bg-sky-400' 
      : 'bg-[#5B21B6]';
    
    const textColor = isDangerous
      ? 'text-black dark:text-white'
      : 'text-white';

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-6 p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${bgColor} ${textColor}`}
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 flex items-center justify-center border-2 border-black ${isDangerous ? 'bg-white dark:bg-slate-600' : 'bg-white/20'}`}>
            <Icon className={`w-6 h-6 ${isDangerous ? 'text-red-500 dark:text-red-400' : textColor === 'text-white' ? 'text-black' : 'text-white'}`} />
          </div>
          <div className="flex-1">
            <div className={`text-lg font-bold mb-2 ${textColor}`}>
              {result.status}
            </div>
            <p className={`mb-3 ${textColor}`}>{result.message}</p>
            {result.recommendation && (
              <p className={`text-sm ${textColor === 'text-white' ? 'text-white/80' : isDangerous ? 'text-black/70 dark:text-white/70' : 'text-black/70'}`}>
                💡 {result.recommendation}
              </p>
            )}
            {result.difference !== undefined && (
              <p className={`text-sm mt-2 font-bold ${textColor}`}>
                {result.difference > 0 ? '+' : ''}{result.difference}°F from threshold
              </p>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-sky-100 dark:bg-slate-900">
      <header className="bg-white dark:bg-slate-800 border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=1600&q=80" 
            alt="Chef checking temperature"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 py-4 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Temperature Safety Checker</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Validate temperatures against food safety standards</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Tabs defaultValue="danger-zone">
          <TabsList className="w-full justify-start mb-6 bg-white dark:bg-slate-700 p-1 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-wrap h-auto gap-1">
            <TabsTrigger value="danger-zone" className="data-[state=active]:bg-[#5B21B6] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold flex-shrink-0 text-xs sm:text-sm">
              <AlertTriangle className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="whitespace-nowrap">Danger Zone</span>
            </TabsTrigger>
            <TabsTrigger value="cooking" className="data-[state=active]:bg-[#5B21B6] data-[state=active]:text-white border-2 border-transparent data-[state=active]:border-black font-bold flex-shrink-0 text-xs sm:text-sm">
              <Flame className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="whitespace-nowrap">Cooking</span>
            </TabsTrigger>
            <TabsTrigger value="holding" className="data-[state=active]:bg-sky-400 data-[state=active]:text-black border-2 border-transparent data-[state=active]:border-black font-bold flex-shrink-0 text-xs sm:text-sm">
              <ThermometerSun className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="whitespace-nowrap">Holding</span>
            </TabsTrigger>
            <TabsTrigger value="cooling" className="data-[state=active]:bg-sky-400 data-[state=active]:text-black border-2 border-transparent data-[state=active]:border-black font-bold flex-shrink-0 text-xs sm:text-sm">
              <Snowflake className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="whitespace-nowrap">Cooling</span>
            </TabsTrigger>
          </TabsList>

          {/* Danger Zone Checker */}
          <TabsContent value="danger-zone">
            <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-500 dark:text-red-400" />
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Temperature Danger Zone Checker</h2>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                The Temperature Danger Zone is 41°F to 135°F. Bacteria multiply rapidly in this range.
              </p>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="danger-temp" className="font-bold">Enter Temperature (°F)</Label>
                  <Input
                    id="danger-temp"
                    type="number"
                    value={dangerZoneTemp}
                    onChange={(e) => setDangerZoneTemp(e.target.value)}
                    placeholder="e.g., 75"
                    className="mt-2 border-2 border-black"
                  />
                </div>

                <Button 
                  onClick={handleDangerZoneCheck}
                  className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Check Temperature
                </Button>
              </div>

              <ResultCard result={dangerZoneResult} icon={AlertTriangle} />
            </div>
          </TabsContent>

          {/* Cooking Temperature Checker */}
          <TabsContent value="cooking">
            <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-6 h-6 text-orange-500 dark:text-orange-400" />
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Cooking Temperature Validator</h2>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Verify that food has reached the minimum safe internal cooking temperature.
              </p>

              <div className="space-y-4">
                <div>
                  <Label className="font-bold">Food Type</Label>
                  <Select value={cookingFood} onValueChange={setCookingFood}>
                    <SelectTrigger className="mt-2 border-2 border-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="poultry">Poultry (165°F)</SelectItem>
                      <SelectItem value="ground_meat">Ground Meat (155°F)</SelectItem>
                      <SelectItem value="seafood">Seafood (145°F)</SelectItem>
                      <SelectItem value="whole_cuts">Whole Cuts - Beef/Pork (145°F)</SelectItem>
                      <SelectItem value="reheated">Reheated Items (165°F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="cooking-temp" className="font-bold">Measured Temperature (°F)</Label>
                  <Input
                    id="cooking-temp"
                    type="number"
                    value={cookingTemp}
                    onChange={(e) => setCookingTemp(e.target.value)}
                    placeholder="e.g., 170"
                    className="mt-2 border-2 border-black"
                  />
                </div>

                <Button 
                  onClick={handleCookingCheck}
                  className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Validate Temperature
                </Button>
              </div>

              <ResultCard result={cookingResult} icon={cookingResult?.isValid ? CheckCircle : AlertTriangle} />
            </div>
          </TabsContent>

          {/* Holding Temperature Checker */}
          <TabsContent value="holding">
            <div className="space-y-4">
              {/* Cold Holding */}
              <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-4">
                  <Snowflake className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Cold Holding (≤41°F)</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Cold TCS foods must be held at 41°F or lower.
                </p>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cold-temp" className="font-bold">Temperature (°F)</Label>
                    <Input
                      id="cold-temp"
                      type="number"
                      value={coldTemp}
                      onChange={(e) => setColdTemp(e.target.value)}
                      placeholder="e.g., 38"
                      className="mt-2 border-2 border-black"
                    />
                  </div>

                  <Button 
                    onClick={handleColdCheck}
                    className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    Check Cold Holding
                  </Button>
                </div>

                <ResultCard result={coldResult} icon={coldResult?.isValid ? CheckCircle : AlertTriangle} />
              </div>

              {/* Hot Holding */}
              <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-4">
                  <Flame className="w-6 h-6 text-orange-500 dark:text-orange-400" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Hot Holding (≥135°F)</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Hot TCS foods must be held at 135°F or higher.
                </p>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="hot-temp" className="font-bold">Temperature (°F)</Label>
                    <Input
                      id="hot-temp"
                      type="number"
                      value={hotTemp}
                      onChange={(e) => setHotTemp(e.target.value)}
                      placeholder="e.g., 140"
                      className="mt-2 border-2 border-black"
                    />
                  </div>

                  <Button 
                    onClick={handleHotCheck}
                    className="w-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                  >
                    Check Hot Holding
                  </Button>
                </div>

                <ResultCard result={hotResult} icon={hotResult?.isValid ? CheckCircle : AlertTriangle} />
              </div>
            </div>
          </TabsContent>

          {/* Cooling Process Checker */}
          <TabsContent value="cooling">
            <div className="bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-4">
                <Snowflake className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Two-Stage Cooling Validator</h2>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Stage 1: 135°F to 70°F in 2 hours. Stage 2: 70°F to 41°F in 4 hours.
              </p>

              <div className="space-y-6">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 border-2 border-black">
                  <h3 className="font-bold mb-3 text-slate-800 dark:text-slate-100">Stage 1 (135°F → 70°F)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-bold">Time (minutes)</Label>
                      <Input
                        type="number"
                        value={coolingData.stage1Time}
                        onChange={(e) => setCoolingData({...coolingData, stage1Time: e.target.value})}
                        placeholder="Max 120"
                        className="mt-1 border-2 border-black"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-bold">End Temp (°F)</Label>
                      <Input
                        type="number"
                        value={coolingData.stage1EndTemp}
                        onChange={(e) => setCoolingData({...coolingData, stage1EndTemp: e.target.value})}
                        placeholder="≤70"
                        className="mt-1 border-2 border-black"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-100 dark:bg-purple-900/30 border-2 border-black">
                  <h3 className="font-bold mb-3 text-slate-800 dark:text-slate-100">Stage 2 (70°F → 41°F)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-bold">Time (minutes)</Label>
                      <Input
                        type="number"
                        value={coolingData.stage2Time}
                        onChange={(e) => setCoolingData({...coolingData, stage2Time: e.target.value})}
                        placeholder="Max 240"
                        className="mt-1 border-2 border-black"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-bold">End Temp (°F)</Label>
                      <Input
                        type="number"
                        value={coolingData.stage2EndTemp}
                        onChange={(e) => setCoolingData({...coolingData, stage2EndTemp: e.target.value})}
                        placeholder="≤41"
                        className="mt-1 border-2 border-black"
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleCoolingCheck}
                  className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Validate Cooling Process
                </Button>
              </div>

              {coolingResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${coolingResult.isValid ? 'bg-sky-400' : 'bg-white dark:bg-slate-700'}`}
                >
                  <div className="space-y-4">
                    <div className={`text-lg font-bold ${coolingResult.isValid ? 'text-black' : 'text-black dark:text-white'}`}>
                      {coolingResult.overallMessage}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className={`p-4 border-2 border-black ${coolingResult.stage1.isValid ? 'bg-white/20' : 'bg-white dark:bg-slate-600'}`}>
                        <p className={`font-medium ${coolingResult.isValid ? 'text-black' : 'text-black dark:text-white'}`}>
                          {coolingResult.stage1.message}
                        </p>
                      </div>
                      <div className={`p-4 border-2 border-black ${coolingResult.stage2.isValid ? 'bg-white/20' : 'bg-white dark:bg-slate-600'}`}>
                        <p className={`font-medium ${coolingResult.isValid ? 'text-black' : 'text-black dark:text-white'}`}>
                          {coolingResult.stage2.message}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Reference */}
        <div className="mt-8 bg-white dark:bg-slate-800 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">Quick Reference: Critical Temperatures</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Danger Zone</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">41°F - 135°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Cold Holding</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">≤41°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Hot Holding</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">≥135°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Reheating</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">165°F within 2 hours</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Poultry</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">165°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Ground Meat</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">155°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Seafood/Whole Cuts</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">145°F</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600">
              <p className="font-bold text-slate-800 dark:text-slate-100">Cooling Total Time</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">≤6 hours</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}