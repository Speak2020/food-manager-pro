/**
 * Food Safety Temperature Validation System
 * Based on ServSafe 7th Edition Standards
 */

// Temperature Danger Zone Constants
export const DANGER_ZONE = {
  MIN: 41,  // °F
  MAX: 135  // °F
};

// Critical Temperature Limits
export const TEMP_LIMITS = {
  POULTRY: { temp: 165, time: 1, label: "Poultry, Stuffing, Reheated Foods" },
  GROUND_MEAT: { temp: 155, time: 17, label: "Ground Meats" },
  SEAFOOD: { temp: 145, time: 15, label: "Seafood" },
  WHOLE_CUTS: { temp: 145, time: 15, label: "Whole Cuts (Beef, Pork, Lamb)" },
  ROASTS: { temp: 145, time: 240, label: "Roasts" },
  HOT_HOLDING: { temp: 135, time: null, label: "Hot Holding" },
  COLD_HOLDING: { temp: 41, time: null, label: "Cold Holding", isMax: true },
  REHEATING: { temp: 165, time: 120, label: "Reheating (within 2 hours)" }
};

/**
 * Checks if a temperature is in the Danger Zone
 * @param {number} temperature - Temperature in Fahrenheit
 * @returns {Object} - { isDangerous: boolean, message: string, zone: string }
 */
export function checkDangerZone(temperature) {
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
}

/**
 * Validates if food has reached safe cooking temperature
 * @param {string} foodType - Type of food (poultry, ground_meat, seafood, whole_cuts)
 * @param {number} temperature - Measured temperature in Fahrenheit
 * @returns {Object} - Validation result
 */
export function validateCookingTemp(foodType, temperature) {
  const limits = {
    poultry: TEMP_LIMITS.POULTRY,
    ground_meat: TEMP_LIMITS.GROUND_MEAT,
    seafood: TEMP_LIMITS.SEAFOOD,
    whole_cuts: TEMP_LIMITS.WHOLE_CUTS,
    roasts: TEMP_LIMITS.ROASTS,
    reheated: TEMP_LIMITS.REHEATING
  };

  const limit = limits[foodType];
  
  if (!limit) {
    return {
      isValid: false,
      status: 'UNKNOWN',
      message: 'Unknown food type. Please select a valid category.'
    };
  }

  const isSafe = temperature >= limit.temp;
  
  return {
    isValid: isSafe,
    status: isSafe ? 'SAFE' : 'UNSAFE',
    message: isSafe 
      ? `✓ SAFE: ${temperature}°F meets the minimum requirement of ${limit.temp}°F for ${limit.label}.`
      : `✗ UNSAFE: ${temperature}°F is below the required ${limit.temp}°F for ${limit.label}. Continue cooking.`,
    requiredTemp: limit.temp,
    holdTime: limit.time,
    difference: temperature - limit.temp,
    foodCategory: limit.label
  };
}

/**
 * Validates cold holding temperature
 * @param {number} temperature - Temperature in Fahrenheit
 * @returns {Object} - Validation result
 */
export function validateColdHolding(temperature) {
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
}

/**
 * Validates hot holding temperature
 * @param {number} temperature - Temperature in Fahrenheit
 * @returns {Object} - Validation result
 */
export function validateHotHolding(temperature) {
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
}

/**
 * Validates two-stage cooling process
 * @param {Object} coolingData - { stage1Time: minutes, stage1StartTemp: F, stage1EndTemp: F, stage2Time: minutes, stage2EndTemp: F }
 * @returns {Object} - Validation result
 */
export function validateCooling(coolingData) {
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
    totalTimeValid: totalTime <= 360,
    overallMessage: (stage1Valid && stage2Valid)
      ? `✓ SAFE: Cooling process completed successfully in ${totalTime} minutes (≤6 hours total).`
      : `✗ UNSAFE: Cooling process failed. Food must be discarded.`
  };
}

/**
 * Get temperature status with color coding
 * @param {number} temperature - Temperature in Fahrenheit
 * @returns {Object} - Status with color
 */
export function getTempStatus(temperature) {
  const dangerCheck = checkDangerZone(temperature);
  
  const colorMap = {
    danger: { bg: 'bg-red-500', text: 'text-red-700', border: 'border-red-500' },
    cold_safe: { bg: 'bg-sky-400', text: 'text-sky-700', border: 'border-sky-500' },
    hot_safe: { bg: 'bg-[#5B21B6]', text: 'text-purple-700', border: 'border-purple-500' }
  };
  
  return {
    ...dangerCheck,
    colors: colorMap[dangerCheck.zone]
  };
}

/**
 * Format temperature for display
 * @param {number} temperature - Temperature in Fahrenheit
 * @returns {string} - Formatted temperature
 */
export function formatTemp(temperature) {
  return `${temperature}°F`;
}