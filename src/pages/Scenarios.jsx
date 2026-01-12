import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, ChefHat, ThermometerSun, Refrigerator, 
  Flame, CheckCircle, XCircle, AlertTriangle, ArrowRight,
  Users, Droplets, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const scenarios = [
  {
    id: 1,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Handwashing After Break',
    situation: 'An employee returns from a 15-minute break where they smoked a cigarette outside and used their phone.',
    question: 'What must the employee do before returning to food prep?',
    options: [
      { text: 'Put on gloves and continue working', correct: false, explanation: 'Gloves alone don\'t eliminate contamination from smoking and phone use.' },
      { text: 'Wash hands for 20 seconds with soap and water', correct: true, explanation: 'Correct! After smoking, using the restroom, touching face/hair, or using a phone, employees must wash hands for at least 20 seconds.' },
      { text: 'Use hand sanitizer and return to work', correct: false, explanation: 'Hand sanitizer doesn\'t replace handwashing after smoking or restroom use.' },
      { text: 'Change apron and continue working', correct: false, explanation: 'Changing apron doesn\'t address hand contamination from smoking and phone use.' }
    ]
  },
  {
    id: 2,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Employee with Jaundice',
    situation: 'You notice a line cook has yellowing of the skin and eyes (jaundice) when they arrive for their shift.',
    question: 'What action must you take as the manager?',
    options: [
      { text: 'Restrict them to non-food tasks', correct: false, explanation: 'Jaundice requires full exclusion, not just restriction.' },
      { text: 'Exclude them from work immediately', correct: true, explanation: 'Correct! Jaundice is a symptom of Hepatitis A. The employee must be excluded from work and cannot return without medical clearance.' },
      { text: 'Let them work if they wear gloves', correct: false, explanation: 'Gloves don\'t prevent Hepatitis A transmission. Employee must be excluded.' },
      { text: 'Send them home after their shift', correct: false, explanation: 'Must exclude immediately - cannot work at all with jaundice symptoms.' }
    ]
  },
  {
    id: 3,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Bare-Hand Contact',
    situation: 'A prep cook is making sandwiches and keeps touching the lettuce and tomatoes with bare hands.',
    question: 'Is this practice acceptable?',
    options: [
      { text: 'Yes, if hands were washed within the last hour', correct: false, explanation: 'Bare-hand contact with ready-to-eat food is never acceptable regardless of handwashing.' },
      { text: 'No, must use gloves, deli paper, or utensils', correct: true, explanation: 'Correct! Ready-to-eat foods must NEVER be touched with bare hands. Use gloves, deli paper, tongs, or utensils.' },
      { text: 'Yes, if the food will be served immediately', correct: false, explanation: 'Timing doesn\'t matter - bare-hand contact with RTE food is prohibited.' },
      { text: 'Yes, vegetables are low-risk foods', correct: false, explanation: 'All ready-to-eat foods, including vegetables, require no bare-hand contact.' }
    ]
  },
  {
    id: 4,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Infected Cut on Hand',
    situation: 'A dishwasher has a small infected cut on their finger. They want to work their scheduled shift.',
    question: 'Under what conditions can they work?',
    options: [
      { text: 'Cannot work until cut is healed', correct: false, explanation: 'They can work if properly covered and restricted from food contact.' },
      { text: 'Can work if cut is covered with waterproof bandage and glove', correct: false, explanation: 'This would work for non-infected cuts, but infected wounds require restriction.' },
      { text: 'Restrict from food contact; can do non-food tasks with covered wound', correct: true, explanation: 'Correct! Infected cuts require restriction from food handling. Cover with waterproof bandage and glove, but keep away from food and clean equipment.' },
      { text: 'Can handle food if they double-glove', correct: false, explanation: 'Infected wounds must not be near food regardless of glove layers.' }
    ]
  },
  {
    id: 5,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Mouse Droppings Discovery',
    situation: 'You arrive early and find mouse droppings near dry storage shelves where flour and sugar are kept.',
    question: 'What is your immediate action?',
    options: [
      { text: 'Clean up droppings and continue operations', correct: false, explanation: 'Must inspect food, contact PCO, and potentially discard contaminated items.' },
      { text: 'Inspect all food for contamination, discard affected items, call PCO immediately', correct: true, explanation: 'Correct! Inspect and discard contaminated food, clean/sanitize area, contact licensed PCO, and document the incident.' },
      { text: 'Set traps yourself and monitor for a week', correct: false, explanation: 'Only licensed PCO should apply pesticides/traps. Don\'t wait a week - act immediately.' },
      { text: 'Move food to another area and continue service', correct: false, explanation: 'Must address contamination properly and involve PCO, not just relocate food.' }
    ]
  },
  {
    id: 6,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Flying Insects Near Dumpster',
    situation: 'Flies are swarming around the outdoor dumpster area, and some are getting inside when staff open the back door.',
    question: 'What preventive measures should be implemented?',
    options: [
      { text: 'Spray insecticide around the door yourself', correct: false, explanation: 'Only licensed PCO can apply pesticides. Also doesn\'t address root cause.' },
      { text: 'Keep dumpster lids closed, clean area regularly, install air curtain or screen', correct: true, explanation: 'Correct! IPM approach: deny access (air curtain, screens, closed doors), deny food (clean dumpster, closed lids), and deny shelter (regular cleaning).' },
      { text: 'Move dumpster further from building', correct: false, explanation: 'Helpful but incomplete - still need proper sanitation and barriers.' },
      { text: 'Just keep back door closed at all times', correct: false, explanation: 'Impractical for operations. Need comprehensive IPM strategy.' }
    ]
  },
  {
    id: 7,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Cockroach Sighting',
    situation: 'During prep, a line cook sees a cockroach crawl across the counter near the cutting boards.',
    question: 'What immediate actions must be taken?',
    options: [
      { text: 'Kill it and continue working', correct: false, explanation: 'One visible cockroach means many more hidden. Requires full response.' },
      { text: 'Stop using area, clean and sanitize, inspect food, notify PCO, document', correct: true, explanation: 'Correct! Stop work in contaminated area, clean/sanitize thoroughly, inspect and discard affected food, contact PCO immediately, and document for health department.' },
      { text: 'Spray pesticide around the area immediately', correct: false, explanation: 'Never spray pesticides near food or prep areas yourself. Only licensed PCO.' },
      { text: 'Set bait traps and continue operations', correct: false, explanation: 'Only PCO can set traps. Cannot continue operations in contaminated area without proper remediation.' }
    ]
  },
  {
    id: 8,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: '3-Compartment Sink Setup',
    situation: 'You\'re training a new employee on manual dishwashing in the 3-compartment sink.',
    question: 'What is the correct order and temperature for the sinks?',
    options: [
      { text: 'Wash (100°F), Rinse (100°F), Sanitize (any temp with chemical)', correct: false, explanation: 'Wash temp should be at least 110°F for effective cleaning.' },
      { text: 'Wash (110°F+), Rinse (clean water), Sanitize (per chemical requirements)', correct: true, explanation: 'Correct! Sink 1: Wash in 110°F+ water with detergent. Sink 2: Rinse in clean warm water. Sink 3: Sanitize per chemical specs (chlorine 50-100ppm at 75°F+, quat 200-400ppm at 75°F+).' },
      { text: 'Rinse first, then wash, then sanitize', correct: false, explanation: 'Wrong order. Must scrape, wash, rinse, sanitize, air dry.' },
      { text: 'All sinks can be room temperature if using strong sanitizer', correct: false, explanation: 'Wash water must be 110°F+ and sanitizers have specific temp requirements.' }
    ]
  },
  {
    id: 9,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Sanitizer Concentration Test',
    situation: 'You\'re using chlorine sanitizer in the 3-compartment sink but haven\'t checked concentration today.',
    question: 'What must you do before sanitizing dishes?',
    options: [
      { text: 'Assume it\'s correct if mixed this morning', correct: false, explanation: 'Sanitizer concentration changes over time and must be tested.' },
      { text: 'Use test strip to verify 50-100 ppm chlorine concentration', correct: true, explanation: 'Correct! Test strips must be used to verify proper sanitizer concentration every time. Chlorine: 50-100ppm, Quat: 200-400ppm, Iodine: 12.5-25ppm.' },
      { text: 'Add more sanitizer until water smells like bleach', correct: false, explanation: 'Cannot judge concentration by smell. Must use test strips for accuracy.' },
      { text: 'Hot water alone is enough if 171°F', correct: false, explanation: 'Hot water sanitizing requires 171°F for 30 seconds, not typical for 3-comp sinks due to burn risk.' }
    ]
  },
  {
    id: 10,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Wiping Cloth Storage',
    situation: 'Throughout service, servers use wiping cloths to clean tables between guests.',
    question: 'How should the wiping cloths be stored between uses?',
    options: [
      { text: 'Leave on tables to air dry', correct: false, explanation: 'Cloths will become contaminated and won\'t sanitize properly.' },
      { text: 'Store in bucket of sanitizer solution at proper concentration', correct: true, explanation: 'Correct! Wiping cloths must be stored in sanitizer solution at proper concentration (tested with strips) when not in active use.' },
      { text: 'Rinse and hang to dry between uses', correct: false, explanation: 'Rinsing alone doesn\'t sanitize. Cloths must be in sanitizer solution.' },
      { text: 'Keep in apron pocket for easy access', correct: false, explanation: 'Cloths in pockets become contaminated. Must store in sanitizer solution.' }
    ]
  },
  {
    id: 11,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Ground Beef Burgers',
    situation: 'You\'re cooking ground beef burgers for lunch service. The kitchen is busy and you need to get these out quickly.',
    question: 'What internal temperature must the burgers reach?',
    options: [
      { text: '145°F for 15 seconds', correct: false, explanation: 'This is for whole cuts of beef, not ground meat.' },
      { text: '155°F for 17 seconds', correct: true, explanation: 'Correct! Ground meat must reach 155°F for 17 seconds to kill E. coli and other pathogens.' },
      { text: '165°F for 1 second', correct: false, explanation: 'This is for poultry, not ground beef.' },
      { text: '135°F is fine if served immediately', correct: false, explanation: 'This is dangerously low for ground meat.' }
    ]
  },
  {
    id: 2,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Walk-In Cooler Organization',
    situation: 'You just received a delivery of raw chicken, cooked ham, raw salmon, and fresh lettuce. They all need to be stored in the walk-in cooler.',
    question: 'What is the correct storage order from top to bottom?',
    options: [
      { text: 'Chicken → Ham → Salmon → Lettuce', correct: false, explanation: 'Raw chicken should never be above ready-to-eat foods.' },
      { text: 'Lettuce → Ham → Salmon → Chicken', correct: true, explanation: 'Correct! Ready-to-eat foods on top, then foods by cooking temperature (145°F, 145°F, 165°F). Highest cooking temp goes lowest.' },
      { text: 'Ham → Lettuce → Chicken → Salmon', correct: false, explanation: 'Raw chicken above salmon violates cross-contamination prevention.' },
      { text: 'All can be stored on the same shelf if covered', correct: false, explanation: 'Never store raw meats with ready-to-eat foods on the same shelf.' }
    ]
  },
  {
    id: 3,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Leftover Chicken Soup',
    situation: 'A customer orders chicken soup that was prepared yesterday and stored at 41°F. You need to reheat it for service.',
    question: 'What temperature must the soup reach, and how quickly?',
    options: [
      { text: '135°F within 1 hour', correct: false, explanation: 'This is hot holding temperature, not reheating requirement.' },
      { text: '155°F within 2 hours', correct: false, explanation: 'This is cooking temperature for ground meat, not reheating.' },
      { text: '165°F within 2 hours', correct: true, explanation: 'Correct! All reheated foods must reach 165°F within 2 hours to ensure food safety.' },
      { text: '145°F, any time is fine', correct: false, explanation: 'Temperature is too low and timeframe is critical.' }
    ]
  },
  {
    id: 4,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Stuffed Pork Chops',
    situation: 'You\'re preparing stuffed pork chops with a breadcrumb and vegetable stuffing for a special dinner service.',
    question: 'What internal temperature must the stuffed pork chops reach?',
    options: [
      { text: '145°F for 15 seconds', correct: false, explanation: 'Stuffed foods require higher temperature due to contamination risk.' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, but stuffed foods need higher temp.' },
      { text: '165°F for 1 second', correct: true, explanation: 'Correct! All stuffed foods, including stuffed meat, must reach 165°F because stuffing can introduce pathogens into the center.' },
      { text: '135°F if pork is pre-cooked', correct: false, explanation: 'Stuffed items always require 165°F regardless of pre-cooking.' }
    ]
  },
  {
    id: 5,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'TCS Food Labeling',
    situation: 'You prepared a large batch of potato salad at 10 AM on Monday. It\'s been stored properly at 41°F.',
    question: 'When must the potato salad be discarded?',
    options: [
      { text: 'Thursday at 10 AM', correct: false, explanation: 'This is only 3 days - you have more time.' },
      { text: 'Sunday at 11:59 PM', correct: false, explanation: 'Close, but the 7-day count includes the prep day.' },
      { text: 'Monday at 10 AM (next week)', correct: true, explanation: 'Correct! Ready-to-eat TCS food can be stored for 7 days at 41°F. Day 1 is Monday when prepared, so it must be discarded by the following Monday.' },
      { text: 'Tuesday at 10 AM (next week)', correct: false, explanation: 'This exceeds the 7-day limit. Day 1 is the prep day.' }
    ]
  },
  {
    id: 6,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Mashed Potatoes from Catering',
    situation: 'Leftover mashed potatoes from a catering event were properly cooled and stored at 41°F. You want to serve them at today\'s lunch buffet.',
    question: 'How should you reheat them for the steam table?',
    options: [
      { text: 'Place directly in steam table and let it heat up', correct: false, explanation: 'Steam tables are for holding, NOT reheating. You must use rapid reheating methods.' },
      { text: 'Microwave to 165°F within 2 hours, then transfer to steam table', correct: true, explanation: 'Correct! Use rapid reheating (microwave, oven, stove) to reach 165°F within 2 hours, then transfer to steam table to hold at 135°F+.' },
      { text: 'Heat to 135°F in steam table over 4 hours', correct: false, explanation: 'Too slow and wrong temperature. Must reach 165°F within 2 hours using rapid method.' },
      { text: 'Reheat to 155°F on stovetop', correct: false, explanation: 'Temperature is too low - all reheated food must reach 165°F.' }
    ]
  },
  {
    id: 7,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Salmon Fillets',
    situation: 'You\'re preparing fresh salmon fillets for dinner service. A customer asks for theirs "medium-rare" (slightly pink in center).',
    question: 'What is the minimum safe internal temperature for the salmon?',
    options: [
      { text: '120°F if customer requests', correct: false, explanation: 'You cannot serve undercooked TCS food regardless of customer request in most jurisdictions.' },
      { text: '135°F for hot holding', correct: false, explanation: 'This is hot holding temperature, not cooking temperature.' },
      { text: '145°F for 15 seconds', correct: true, explanation: 'Correct! All seafood must reach 145°F for 15 seconds. If customer wants undercooked, they must sign a waiver (if allowed by local regulations).' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, which is higher than needed for whole fish.' }
    ]
  },
  {
    id: 8,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Hot Food Cooling',
    situation: 'At 3 PM, you made a large pot of chili (starting temp 180°F). It needs to be cooled for storage.',
    question: 'What are the cooling requirements?',
    options: [
      { text: 'Cool to 41°F within 4 hours total', correct: false, explanation: 'You have 6 hours total using the two-stage cooling method.' },
      { text: '180°F to 70°F in 2 hours, then 70°F to 41°F in 4 more hours', correct: true, explanation: 'Correct! Two-stage cooling: 135°F to 70°F in 2 hours (or faster from higher temps), then 70°F to 41°F within 4 additional hours.' },
      { text: 'Let cool at room temp overnight, then refrigerate', correct: false, explanation: 'Dangerously wrong - extended time in danger zone breeds bacteria.' },
      { text: 'Place directly in walk-in and cool within 6 hours', correct: false, explanation: 'Missing the critical first stage requirement (must reach 70°F within 2 hours).' }
    ]
  },
  {
    id: 9,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Fried Chicken Reheating',
    situation: 'Fried chicken from yesterday\'s service (properly stored at 41°F) needs to be reheated for a customer order.',
    question: 'What is the correct reheating procedure?',
    options: [
      { text: 'Reheat in oven to 145°F', correct: false, explanation: 'Temperature is too low for reheating.' },
      { text: 'Reheat to 165°F within 2 hours', correct: true, explanation: 'Correct! Previously cooked foods must be reheated to 165°F within 2 hours using rapid heating methods (oven, fryer, microwave).' },
      { text: 'Reheat to 135°F for immediate service', correct: false, explanation: '135°F is only for hot holding, not reheating. Must reach 165°F.' },
      { text: 'Serve cold - fried chicken is safe at any temp', correct: false, explanation: 'If serving hot, must reheat to 165°F. Cannot partially reheat and serve.' }
    ]
  },
  {
    id: 10,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Eggs for Breakfast Buffet',
    situation: 'You\'re preparing scrambled eggs for a breakfast buffet at a senior living facility (highly susceptible population).',
    question: 'What internal temperature must the eggs reach?',
    options: [
      { text: '145°F if served immediately', correct: false, explanation: 'For HSP facilities, eggs must reach higher temperature.' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, not eggs.' },
      { text: '165°F for 1 second', correct: true, explanation: 'Correct! For highly susceptible populations (HSP) like seniors, children, or immunocompromised, eggs must reach 165°F.' },
      { text: '135°F is fine for buffet service', correct: false, explanation: 'This is hot holding temp, not cooking temp, and too low for HSP.' }
    ]
  },
  {
    id: 11,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Raw Ground Beef Storage',
    situation: 'You receive a delivery of fresh ground beef at 9 AM. The thermometer reads 38°F. Other items need to go in the cooler too.',
    question: 'Where should the ground beef be stored?',
    options: [
      { text: 'Top shelf - it arrived first', correct: false, explanation: 'Raw ground beef should never be on top shelf.' },
      { text: 'Second shelf - below ready-to-eat, above poultry', correct: false, explanation: 'Ground meat (155°F) should be below whole cuts (145°F) but above poultry (165°F).' },
      { text: 'Fourth shelf - below whole cuts, above poultry', correct: true, explanation: 'Correct! Storage order by cooking temp: ready-to-eat (top), seafood (145°F), whole cuts (145°F), ground meat (155°F), poultry (165°F - bottom).' },
      { text: 'Anywhere is fine if in sealed container', correct: false, explanation: 'Storage order must be followed even with sealed containers to prevent drips.' }
    ]
  },
  {
    id: 12,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Microwave Reheating for Retail',
    situation: 'A customer is purchasing a refrigerated pre-made meal from your retail case to heat in your microwave.',
    question: 'What instructions must you provide?',
    options: [
      { text: 'Heat until steaming hot (about 2 minutes)', correct: false, explanation: 'Not specific enough - must reach exact temperature.' },
      { text: 'Heat to 165°F, let stand covered 2 minutes, rotate/stir', correct: true, explanation: 'Correct! Microwave reheating requires 165°F, standing time covered, and rotating or stirring for even heating to eliminate cold spots.' },
      { text: 'Heat to 145°F and serve immediately', correct: false, explanation: 'Temperature too low and missing critical microwave safety steps.' },
      { text: 'Heat on high for 3 minutes without checking temp', correct: false, explanation: 'Must verify 165°F with thermometer and follow proper microwave procedures.' }
    ]
  },
  {
    id: 13,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Shellfish Tag Retention',
    situation: 'You receive a delivery of fresh oysters with a shellfish tag attached. After serving all oysters, a server asks what to do with the tag.',
    question: 'What must be done with shellfish tags?',
    options: [
      { text: 'Throw away immediately after last oyster is served', correct: false, explanation: 'Tags must be kept for traceability in case of outbreak.' },
      { text: 'Keep on file for 90 days from date of last oyster sale', correct: true, explanation: 'Correct! Shellfish tags must be kept for 90 days from the date the last item is sold or served for outbreak tracing purposes.' },
      { text: 'Return to supplier with next order', correct: false, explanation: 'Tags stay with the restaurant for health department records.' },
      { text: 'Keep for 7 days like other TCS food labels', correct: false, explanation: 'Shellfish tags have special 90-day retention requirement.' }
    ]
  },
  {
    id: 14,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Rejected Delivery',
    situation: 'A meat delivery arrives with some packages reading 45°F on your thermometer. The driver insists their truck thermometer shows 40°F.',
    question: 'What should you do?',
    options: [
      { text: 'Accept delivery since driver\'s thermometer is accurate', correct: false, explanation: 'Your measurement is what matters for your liability.' },
      { text: 'Reject items over 41°F and document on invoice', correct: true, explanation: 'Correct! Cold TCS food must arrive at 41°F or lower. Reject items in danger zone, note on delivery invoice, and document with photos/temps.' },
      { text: 'Accept and cook immediately to kill bacteria', correct: false, explanation: 'Food already in danger zone may have grown dangerous bacteria levels.' },
      { text: 'Place in freezer for 2 hours then use', correct: false, explanation: 'Cannot undo temperature abuse. Must reject contaminated delivery.' }
    ]
  },
  {
    id: 15,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Dented Can Inspection',
    situation: 'A delivery of canned tomatoes includes several cans with small dents on the side, but no swelling or leaking.',
    question: 'Should you accept these cans?',
    options: [
      { text: 'Reject all dented cans regardless of severity', correct: false, explanation: 'Small dents on side without compromise are acceptable.' },
      { text: 'Accept only if dents are on sides, not seams, and no swelling/leaking', correct: true, explanation: 'Correct! Reject cans with dents on seams, severe dents, swelling, leaking, or rust. Small side dents without seal compromise are acceptable.' },
      { text: 'Accept all cans if expiration date is valid', correct: false, explanation: 'Expiration date doesn\'t matter if can integrity is compromised.' },
      { text: 'Transfer contents to clean container immediately', correct: false, explanation: 'Should reject compromised cans at receiving, not try to salvage.' }
    ]
  },
  {
    id: 16,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Critical Control Point Monitoring',
    situation: 'You\'ve identified cooking temperature as a CCP for your grilled chicken. A new cook is working the grill station.',
    question: 'What monitoring procedure should be in place?',
    options: [
      { text: 'Check temperature of first and last chicken of the day', correct: false, explanation: 'Must monitor at appropriate intervals throughout service.' },
      { text: 'Check internal temp of every chicken batch and document', correct: true, explanation: 'Correct! CCPs must be monitored at established frequencies (every batch, every hour, etc.), temperatures documented, and corrective action taken if critical limit missed.' },
      { text: 'Trust cook\'s experience after initial training', correct: false, explanation: 'CCPs require continuous monitoring and documentation, not trust.' },
      { text: 'Only check if chicken looks undercooked', correct: false, explanation: 'Cannot judge doneness by appearance. Must verify temp consistently.' }
    ]
  },
  {
    id: 17,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Corrective Action Required',
    situation: 'Temperature log shows walk-in cooler reached 48°F for 3 hours overnight due to door being left ajar.',
    question: 'What corrective action is required?',
    options: [
      { text: 'Close door and continue using all food', correct: false, explanation: 'Food held in danger zone for extended time must be evaluated.' },
      { text: 'Evaluate each food item for time in danger zone, discard TCS foods over 4 hours at 41-70°F', correct: true, explanation: 'Correct! Document incident, evaluate each food\'s time/temp exposure, discard TCS foods that exceeded safety limits, identify root cause, and implement prevention.' },
      { text: 'Cook everything to 165°F before serving', correct: false, explanation: 'Cannot salvage temperature-abused food by cooking. Some may be unsafe.' },
      { text: 'Reduce cooler temperature to 35°F to compensate', correct: false, explanation: 'Cannot undo time in danger zone. Must discard compromised food.' }
    ]
  },
  {
    id: 18,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Hazard Analysis - New Menu Item',
    situation: 'You\'re adding raw oysters to your menu. You need to conduct a hazard analysis.',
    question: 'What are the critical food safety hazards for raw oysters?',
    options: [
      { text: 'Only worry about cooking temperature', correct: false, explanation: 'Raw oysters aren\'t cooked - different hazards apply.' },
      { text: 'Biological (Vibrio), source/receiving temp (50°F max), storage (41°F), cross-contamination', correct: true, explanation: 'Correct! Raw oysters: biological hazard (Vibrio vulnificus), must receive at proper temp, store cold, prevent cross-contamination, verify approved source, keep tags 90 days.' },
      { text: 'No hazards if purchased from reputable supplier', correct: false, explanation: 'Even from approved sources, raw oysters have inherent risks requiring controls.' },
      { text: 'Same hazards as cooked seafood', correct: false, explanation: 'Raw oysters have unique hazards including Vibrio and higher susceptibility risks.' }
    ]
  },
  {
    id: 19,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Vomiting Employee',
    situation: 'A prep cook vomits in the restroom during their shift. They say they feel better and want to continue working.',
    question: 'What action must you take?',
    options: [
      { text: 'Let them work if they wash hands thoroughly', correct: false, explanation: 'Vomiting requires immediate exclusion from work.' },
      { text: 'Exclude from work immediately; cannot return for 24 hours after symptoms stop', correct: true, explanation: 'Correct! Vomiting requires exclusion. Cannot return until symptom-free for 24 hours (or 48 hours for Norovirus diagnosis). Clean/sanitize contaminated areas immediately.' },
      { text: 'Restrict to non-food tasks for rest of shift', correct: false, explanation: 'Vomiting requires full exclusion, not just restriction.' },
      { text: 'Send home after shift is complete', correct: false, explanation: 'Must exclude immediately - cannot continue working at all.' }
    ]
  },
  {
    id: 20,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Cutting Board Sanitization',
    situation: 'After cutting raw chicken, you need to use the same cutting board for vegetables.',
    question: 'What must be done before cutting vegetables?',
    options: [
      { text: 'Rinse board with hot water', correct: false, explanation: 'Rinsing alone doesn\'t remove pathogens.' },
      { text: 'Scrape, wash with soap and hot water, rinse, sanitize, air dry', correct: true, explanation: 'Correct! Remove debris, wash in 110°F+ water with detergent, rinse, sanitize (chemical or 171°F water), then air dry. Or use separate color-coded boards.' },
      { text: 'Wipe with sanitizer cloth', correct: false, explanation: 'Wiping doesn\'t remove proteins and debris. Need full wash/rinse/sanitize.' },
      { text: 'Flip board to use other side', correct: false, explanation: 'Contamination can transfer through board. Must wash and sanitize.' }
    ]
  },
  {
    id: 21,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Dry Storage Temperature',
    situation: 'Your dry storage room thermometer reads 85°F on a hot summer day. You store flour, sugar, rice, and canned goods here.',
    question: 'Is this temperature acceptable?',
    options: [
      { text: 'Yes, dry foods are stable at any temperature', correct: false, explanation: 'High temperatures accelerate spoilage and attract pests.' },
      { text: 'No, dry storage should be 50-70°F to prevent pest activity and maintain quality', correct: true, explanation: 'Correct! Dry storage should be cool (50-70°F), dry (50-60% humidity), well-lit, and well-ventilated to prevent pest activity and food deterioration.' },
      { text: 'Yes, as long as humidity is low', correct: false, explanation: 'Temperature is still important even with low humidity.' },
      { text: 'Only problematic for chocolate and spices', correct: false, explanation: 'High temps affect all stored foods and increase pest activity.' }
    ]
  },
  {
    id: 22,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Sous Vide Cooking',
    situation: 'You\'re using sous vide to cook chicken breasts at 145°F for 90 minutes in a catering operation.',
    question: 'Is this time-temperature combination safe?',
    options: [
      { text: 'Yes, extended time at lower temp achieves same safety', correct: true, explanation: 'Correct! Sous vide uses time-temperature combinations. 145°F for 90 minutes on chicken achieves equivalent safety to 165°F instant. Must have HACCP plan and validated process.' },
      { text: 'No, chicken must reach 165°F regardless of time', correct: false, explanation: 'Alternative time-temperature combinations are allowed with proper HACCP validation.' },
      { text: 'Yes, but only for immediate service', correct: false, explanation: 'Proper sous vide process is safe for both immediate service and cooling.' },
      { text: 'No, sous vide is never approved for poultry', correct: false, explanation: 'Sous vide is acceptable with validated HACCP plan and correct time-temp combos.' }
    ]
  },
  {
    id: 23,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Pesticide Application',
    situation: 'You see ants in the dining area. You have a can of ant spray under the sink.',
    question: 'Can you spray the pesticide yourself?',
    options: [
      { text: 'Yes, it\'s just dining area not kitchen', correct: false, explanation: 'Only licensed PCO can apply pesticides in food establishments.' },
      { text: 'No, only licensed PCO can apply pesticides in food service', correct: true, explanation: 'Correct! Only licensed Pest Control Operator can apply pesticides. Contact PCO, document sighting, and implement IPM (seal entry points, remove food sources).' },
      { text: 'Yes, if you spray after hours when no guests present', correct: false, explanation: 'License requirement doesn\'t change based on time of day.' },
      { text: 'Yes, for non-food areas you can handle it', correct: false, explanation: 'All areas of food establishment require licensed PCO for pesticide application.' }
    ]
  },
  {
    id: 24,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Verification Procedures',
    situation: 'Your HACCP plan identifies cooling as a CCP. Staff document cooling temps, but several recent violations have occurred.',
    question: 'What verification procedure is needed?',
    options: [
      { text: 'Trust the documentation logs', correct: false, explanation: 'Verification requires independent checking beyond monitoring.' },
      { text: 'Manager spot-checks cooling temps, reviews logs weekly, recalibrates thermometers monthly', correct: true, explanation: 'Correct! Verification confirms HACCP system works: manager observations, log reviews, thermometer calibration, testing procedures, and periodic HACCP plan review.' },
      { text: 'Only verify when health inspector visits', correct: false, explanation: 'Verification must be ongoing, not just for inspections.' },
      { text: 'Install automated cooling monitoring system', correct: false, explanation: 'Technology helps but doesn\'t replace verification procedures and management oversight.' }
    ]
  },
  {
    id: 25,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Jewelry Policy',
    situation: 'A new server arrives for their first shift wearing a watch, wedding ring, and medical alert bracelet.',
    question: 'Which jewelry items must be removed before working?',
    options: [
      { text: 'None - personal jewelry is acceptable', correct: false, explanation: 'Most jewelry harbors pathogens and must be removed.' },
      { text: 'Watch only - rings and bracelets are fine', correct: false, explanation: 'More jewelry must be removed in food service.' },
      { text: 'Watch and wedding ring - can keep medical bracelet if covered', correct: false, explanation: 'Wedding rings (except plain bands) must also be removed.' },
      { text: 'Watch must be removed; plain wedding band OK; medical bracelet OK if covered with long sleeves', correct: true, explanation: 'Correct! Remove watches, bracelets, and rings except plain wedding band. Medical alert bracelets may be worn if covered by long sleeves.' }
    ]
  },
  {
    id: 26,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Food Contact Surface Frequency',
    situation: 'You\'re establishing cleaning schedules for your restaurant.',
    question: 'How often must food contact surfaces be cleaned and sanitized?',
    options: [
      { text: 'Once per day at closing', correct: false, explanation: 'Food contact surfaces need more frequent cleaning.' },
      { text: 'Every 4 hours when in continuous use, or when switching tasks, or when contaminated', correct: true, explanation: 'Correct! Food contact surfaces must be cleaned and sanitized: every 4 hours during continuous use, when switching between foods (especially raw to ready-to-eat), and whenever contaminated.' },
      { text: 'Only when visibly soiled', correct: false, explanation: 'Pathogens are invisible. Can\'t rely on visual inspection alone.' },
      { text: 'After each individual use', correct: false, explanation: 'Every 4 hours is the standard for continuous use, not after each use.' }
    ]
  },
  {
    id: 27,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Modified Atmosphere Packaging',
    situation: 'You receive vacuum-sealed fish with modified atmosphere packaging (MAP). It\'s cold to touch at 39°F.',
    question: 'How should this product be stored?',
    options: [
      { text: 'Store at 41°F or lower like regular fish', correct: false, explanation: 'MAP products have special temperature requirements.' },
      { text: 'Store at 38°F or lower to prevent Clostridium botulinum growth', correct: true, explanation: 'Correct! Reduced oxygen packaging (ROP) including MAP must be stored at 38°F or lower to prevent C. botulinum toxin formation, or per manufacturer requirements.' },
      { text: 'Freeze immediately upon receipt', correct: false, explanation: 'Not required if proper refrigeration temperature maintained.' },
      { text: 'Open package and repackage in regular wrap', correct: false, explanation: 'Defeats purpose of MAP and introduces contamination risk.' }
    ]
  },
  {
    id: 28,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Partial Cooking Method',
    situation: 'Your catering operation wants to partially cook chicken at the commissary, then finish cooking at event sites.',
    question: 'What requirements must be met for partial cooking?',
    options: [
      { text: 'Cook to any temp, then finish later', correct: false, explanation: 'Partial cooking has specific requirements to prevent bacterial growth.' },
      { text: 'Not allowed - must fully cook or serve raw', correct: false, explanation: 'Partial cooking is allowed with proper procedures.' },
      { text: 'Initial cook no longer than 60 minutes, cool immediately, store 41°F or lower, final cook to 165°F', correct: true, explanation: 'Correct! Partial cooking requires: max 60 min initial cook, immediate cooling, storage at 41°F or lower, final cook to 165°F, documentation, and health department approval.' },
      { text: 'Cook to 145°F, refrigerate, then finish to 165°F', correct: false, explanation: 'Initial cook time is limited to 60 minutes max regardless of temp reached.' }
    ]
  },
  {
    id: 29,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Frozen Food Receiving',
    situation: 'A delivery of frozen shrimp arrives. Some boxes show ice crystals and signs of refreezing.',
    question: 'Should you accept this delivery?',
    options: [
      { text: 'Yes, it\'s still frozen', correct: false, explanation: 'Ice crystals and refreezing indicate temperature abuse.' },
      { text: 'No - reject signs of thawing and refreezing', correct: true, explanation: 'Correct! Reject frozen foods with: ice crystals, signs of thawing/refreezing, fluids in packages, frozen liquids on packaging, or temperatures above 0°F.' },
      { text: 'Accept and use immediately for tonight\'s service', correct: false, explanation: 'Quality and safety compromised by temperature abuse.' },
      { text: 'Accept and re-freeze at colder temperature', correct: false, explanation: 'Cannot undo temperature abuse damage. Must reject at receiving.' }
    ]
  },
  {
    id: 30,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Reporting Illness',
    situation: 'An employee calls saying they have diarrhea and don\'t feel well enough to work their shift today.',
    question: 'What must you document and what are the next steps?',
    options: [
      { text: 'Just mark them absent for the shift', correct: false, explanation: 'Foodborne illness reporting has legal requirements.' },
      { text: 'Document symptoms, exclude for 24 hours after symptoms stop, ask about Big 6 diagnosis', correct: true, explanation: 'Correct! Document illness and symptoms, exclude until symptom-free for 24 hours (48 for norovirus), ask about diagnosis (Big 6 requires longer exclusion), report outbreak patterns to health dept.' },
      { text: 'Tell them to come in if they feel better by afternoon', correct: false, explanation: 'Symptoms require minimum 24-hour exclusion after resolution.' },
      { text: 'Only documentation needed if they work with gloves', correct: false, explanation: 'Gloves don\'t prevent transmission of foodborne pathogens from ill workers.' }
    ]
  },
  {
    id: 31,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Pest Prevention - Delivery',
    situation: 'Fresh produce arrives in cardboard boxes showing signs of water damage and potential pest activity.',
    question: 'What should you do with these boxes?',
    options: [
      { text: 'Accept and spray with pesticide before storing', correct: false, explanation: 'Never accept potentially infested items or spray near food.' },
      { text: 'Inspect produce, transfer to clean containers, discard cardboard boxes outside', correct: true, explanation: 'Correct! Inspect produce carefully for pests, transfer to clean containers, remove/discard boxes immediately outside facility. Never store cardboard in prep areas (pest habitat).' },
      { text: 'Store boxes in dry storage away from food', correct: false, explanation: 'Contaminated boxes should leave facility entirely, not be stored anywhere.' },
      { text: 'Accept only if supplier promises to improve', correct: false, explanation: 'Must address current delivery - supplier promises don\'t fix current infestation risk.' }
    ]
  },
  {
    id: 32,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Record Keeping',
    situation: 'Health inspector asks to see your HACCP monitoring records for the past month.',
    question: 'What records must you be able to provide?',
    options: [
      { text: 'Just current day\'s temperature logs', correct: false, explanation: 'Must maintain longer record retention.' },
      { text: 'All CCP monitoring logs, corrective actions taken, verification records, and calibration logs', correct: true, explanation: 'Correct! HACCP records include: all CCP monitoring logs (temps, times, dates, staff initials), corrective actions with resolution, verification activities, equipment calibration, supplier docs, training records.' },
      { text: 'Records not required if no violations occurred', correct: false, explanation: 'Records prove your system works and are legally required.' },
      { text: 'Only records for critical violations', correct: false, explanation: 'All CCP monitoring must be documented, not just violations.' }
    ]
  },
  {
    id: 33,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Cleaning vs Sanitizing',
    situation: 'A server asks if they can just sanitize tables between guests without washing them first.',
    question: 'What is the correct procedure?',
    options: [
      { text: 'Sanitizer alone is fine for light soil', correct: false, explanation: 'Must clean before sanitizing for effectiveness.' },
      { text: 'Clean first to remove food/soil, then apply sanitizer', correct: true, explanation: 'Correct! Must clean (remove debris with detergent) before sanitizing. Sanitizer only works on clean surfaces - soil prevents pathogen contact.' },
      { text: 'Use extra-strength sanitizer to skip cleaning step', correct: false, explanation: 'Concentration doesn\'t replace cleaning. Debris blocks sanitizer effectiveness.' },
      { text: 'Cleaning and sanitizing are the same thing', correct: false, explanation: 'Cleaning removes soil/debris; sanitizing reduces pathogens to safe levels. Both needed.' }
    ]
  },
  {
    id: 34,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Ice Machine Storage',
    situation: 'Staff have been using the ice bin to cool bottles of water and soda for quick chilling.',
    question: 'Is this practice acceptable?',
    options: [
      { text: 'Yes, if containers are clean', correct: false, explanation: 'Never store items directly in ice used for consumption.' },
      { text: 'No - ice for consumption cannot be used as cooling medium for containers', correct: true, explanation: 'Correct! Ice for consumption must not be used to cool containers, bottles, or food items. Use separate ice for cooling, or use cold water bath with ice added separately.' },
      { text: 'Yes, as long as bottles don\'t touch ice scoop', correct: false, explanation: 'Containers still contaminate the ice supply used for beverages.' },
      { text: 'Yes, if bottles are sanitized first', correct: false, explanation: 'Even sanitized containers can\'t be stored in ice meant for consumption.' }
    ]
  },
  {
    id: 35,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Customer Special Request - Rare Burger',
    situation: 'A customer requests a hamburger cooked rare (pink in middle) at your family restaurant.',
    question: 'How should you handle this request?',
    options: [
      { text: 'Serve as requested - customer knows the risk', correct: false, explanation: 'Most jurisdictions prohibit undercooked ground meat without consumer advisory.' },
      { text: 'Refuse - cannot serve ground beef below 155°F without proper advisory disclosure', correct: true, explanation: 'Correct! Cannot serve undercooked ground meat, eggs, or poultry without consumer advisory (disclosure statement + asterisks on menu). Many jurisdictions prohibit entirely for high-risk items.' },
      { text: 'Serve if customer signs a waiver', correct: false, explanation: 'Waivers don\'t override food code in most jurisdictions.' },
      { text: 'Cook to 145°F as a compromise', correct: false, explanation: 'Still dangerously undercooked for ground meat. Must reach 155°F.' }
    ]
  },
  {
    id: 36,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Glove Usage Policy',
    situation: 'A new employee asks if they should change gloves after handling money at the register before touching food.',
    question: 'What is the correct glove policy?',
    options: [
      { text: 'Gloves don\'t need changing if they look clean', correct: false, explanation: 'Contamination is invisible. Must change after certain activities.' },
      { text: 'Change gloves after handling money, touching face/hair, handling raw food, before new task, or if torn', correct: true, explanation: 'Correct! Change gloves: when torn/damaged, after touching bare skin/hair, after handling raw meat, before starting new task, after handling trash/money, at least every 4 hours.' },
      { text: 'Only change gloves once per shift', correct: false, explanation: 'Gloves must be changed much more frequently.' },
      { text: 'Washing hands is enough - gloves optional', correct: false, explanation: 'Gloves required for handling ready-to-eat foods, even with handwashing.' }
    ]
  },
  {
    id: 37,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Food Storage Off Floor',
    situation: 'During a busy receiving period, staff temporarily place cases of lettuce directly on the kitchen floor.',
    question: 'Is this acceptable?',
    options: [
      { text: 'Yes, if floor is clean', correct: false, explanation: 'Floor storage violates food code regardless of cleanliness.' },
      { text: 'No - all food must be stored minimum 6 inches off floor', correct: true, explanation: 'Correct! All food, equipment, and single-use items must be stored at least 6 inches off floor on shelves/pallets to prevent contamination, allow cleaning, and deter pests.' },
      { text: 'Yes, if moved to shelves within one hour', correct: false, explanation: 'Time limit doesn\'t make floor storage acceptable.' },
      { text: 'Yes, for unopened cases in original packaging', correct: false, explanation: 'Packaging doesn\'t change requirement - 6 inches off floor always.' }
    ]
  },
  {
    id: 38,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Air Curtain Installation',
    situation: 'Flies keep entering through your frequently-used delivery door. A manager suggests installing an air curtain.',
    question: 'Is this an effective IPM strategy?',
    options: [
      { text: 'No, only screens work for fly prevention', correct: false, explanation: 'Air curtains are recognized IPM tools.' },
      { text: 'Yes - air curtains create barrier preventing flying insect entry when doors open', correct: true, explanation: 'Correct! Air curtains blow continuous air stream across door opening, preventing flying insects while allowing easy access. Part of IPM "Deny Access" strategy along with screens, door sweeps, sealed gaps.' },
      { text: 'No, air currents attract more flies', correct: false, explanation: 'Properly installed air curtains repel insects, not attract them.' },
      { text: 'Only effective if combined with pesticide spray', correct: false, explanation: 'Air curtains work independently as preventive measure.' }
    ]
  },
  {
    id: 39,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Prerequisite Programs',
    situation: 'Before implementing HACCP, your facility needs to establish prerequisite programs.',
    question: 'Which are examples of prerequisite programs?',
    options: [
      { text: 'Only employee training is required', correct: false, explanation: 'Many foundation programs needed before HACCP.' },
      { text: 'Employee hygiene, cleaning/sanitation, pest control, equipment maintenance, supplier approval', correct: true, explanation: 'Correct! Prerequisites: personal hygiene program, cleaning/sanitation procedures, pest control plan, equipment calibration/maintenance, approved supplier list, water quality, waste disposal.' },
      { text: 'Temperature monitoring and record keeping', correct: false, explanation: 'These are part of HACCP plan itself, not prerequisites.' },
      { text: 'Menu planning and recipe development', correct: false, explanation: 'These are operational, not prerequisite programs for food safety.' }
    ]
  },
  {
    id: 40,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Chemical Storage',
    situation: 'You need to store cleaning chemicals and sanitizers in your facility.',
    question: 'What are the storage requirements?',
    options: [
      { text: 'Store anywhere convenient as long as labeled', correct: false, explanation: 'Location and segregation are critical for chemical safety.' },
      { text: 'Store in original labeled containers, away from food/equipment, in designated area, with SDS accessible', correct: true, explanation: 'Correct! Chemicals: keep in original containers with labels, store away from food/prep areas, separate/below food storage, ensure good ventilation, keep SDS accessible, never mix chemicals.' },
      { text: 'Can transfer to unlabeled spray bottles for convenience', correct: false, explanation: 'Extremely dangerous - must always keep proper labels.' },
      { text: 'Store in same area as food if containers sealed', correct: false, explanation: 'Must maintain physical separation from food regardless of seals.' }
    ]
  },
  {
    id: 41,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Catering Transport Reheating',
    situation: 'You\'re catering an event and transported hot food that cooled to 100°F during the drive.',
    question: 'What must you do before serving?',
    options: [
      { text: 'Serve immediately since it was recently cooked', correct: false, explanation: 'Food below 135°F is in danger zone and requires action.' },
      { text: 'Place in hot boxes at 135°F and wait until it comes to temp', correct: false, explanation: 'Hot holding equipment cannot be used for reheating - too slow.' },
      { text: 'Reheat rapidly to 165°F within 2 hours using stove/oven, then hold at 135°F+', correct: true, explanation: 'Correct! Use rapid reheating method (stove, oven, microwave - NOT steam table) to reach 165°F within 2 hours, then transfer to hot holding at 135°F or higher.' },
      { text: 'Discard all food that fell below temperature', correct: false, explanation: 'Food can be salvaged with proper rapid reheating if done within 2 hours total time in danger zone.' }
    ]
  },
  {
    id: 42,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Date Marking System',
    situation: 'You prep Caesar dressing on Monday. Today is Wednesday and you\'re training new staff on date marking.',
    question: 'What should the discard date label show?',
    options: [
      { text: 'Wednesday (today is day 3)', correct: false, explanation: 'Day count started when prepped (Monday = day 1).' },
      { text: 'Next Monday (7 days from prep)', correct: true, explanation: 'Correct! 7-day rule: Day 1 = prep day (Monday). Must discard by day 7 (the following Monday). Label should show "Discard by Monday" or the actual date.' },
      { text: 'Friday (safe to use through end of week)', correct: false, explanation: 'Gets only 5 days - ready-to-eat TCS food gets full 7 days.' },
      { text: 'Whenever it smells bad', correct: false, explanation: 'Cannot rely on sensory evaluation. Must follow date marking rules.' }
    ]
  },
  {
    id: 43,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Hair Restraints',
    situation: 'A line cook arrives with long hair tied back in a ponytail but no hat or hair net.',
    question: 'Does this meet food safety requirements?',
    options: [
      { text: 'Yes, ponytail is secure restraint', correct: false, explanation: 'Ponytail alone doesn\'t prevent all hair from falling.' },
      { text: 'No - must wear hat, hair net, or other effective restraint to cover hair', correct: true, explanation: 'Correct! All staff must wear effective hair restraints: hats, hair nets, or caps that cover and contain hair. Beard restraints required for facial hair. Hair ties alone insufficient.' },
      { text: 'Yes, if hair is clean and recently washed', correct: false, explanation: 'Cleanliness doesn\'t eliminate need for physical restraint.' },
      { text: 'Only required in final preparation areas', correct: false, explanation: 'Hair restraints required in all food preparation and service areas.' }
    ]
  },
  {
    id: 44,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Multiple Items Same Grill',
    situation: 'You\'re grilling chicken breasts (165°F), salmon (145°F), and steaks (145°F) simultaneously on one flat-top grill.',
    question: 'How should you verify doneness?',
    options: [
      { text: 'Check temperature of largest piece only', correct: false, explanation: 'Must check each type of protein separately.' },
      { text: 'Check thickest part of each food type, clean thermometer between proteins', correct: true, explanation: 'Correct! Insert thermometer into thickest part of each food type, ensuring different proteins reach their required temps (chicken 165°F, others 145°F). Clean/sanitize probe between uses.' },
      { text: 'Cook everything to 165°F to be safe', correct: false, explanation: 'While safer, overcooks fish and steak. Proper temp monitoring allows optimal cooking.' },
      { text: 'Visual inspection is sufficient for experienced cooks', correct: false, explanation: 'Must use calibrated thermometer - cannot judge internal temp by appearance.' }
    ]
  },
  {
    id: 45,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Supplier Documentation',
    situation: 'You\'re adding a new produce supplier. They offer great prices but can\'t provide food safety documentation.',
    question: 'Should you use this supplier?',
    options: [
      { text: 'Yes, if produce looks fresh and clean', correct: false, explanation: 'Visual inspection doesn\'t verify food safety practices.' },
      { text: 'No - only use approved suppliers who provide inspection certificates, licenses, and safety documentation', correct: true, explanation: 'Correct! Only use approved suppliers who provide: valid business license, health inspection reports, HACCP documentation if applicable, product specifications, and can trace products to source.' },
      { text: 'Yes, local suppliers don\'t need documentation', correct: false, explanation: 'All suppliers regardless of size or location must demonstrate food safety compliance.' },
      { text: 'Try them for one month then decide', correct: false, explanation: 'Must verify compliance before first order, not after using potentially unsafe products.' }
    ]
  },
  {
    id: 46,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'PCO Visit Documentation',
    situation: 'Your PCO just completed monthly inspection and treatment. They left a service report.',
    question: 'What must you do with this documentation?',
    options: [
      { text: 'Glance at it and throw away', correct: false, explanation: 'PCO reports are legal documents that must be kept.' },
      { text: 'Keep on file for inspection, review findings, address any recommendations, log in pest control record', correct: true, explanation: 'Correct! Keep all PCO reports on file, review findings and recommendations, implement corrective actions, maintain pest control log with dates/findings/actions, and make available to health inspector.' },
      { text: 'Only keep if violations were found', correct: false, explanation: 'Must document all visits, not just problematic ones.' },
      { text: 'File but no need to read unless inspector asks', correct: false, explanation: 'Manager must review to identify trends and implement preventive measures.' }
    ]
  },
  {
    id: 47,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Flow Diagram Creation',
    situation: 'You\'re developing HACCP plan for chicken Caesar salad. You need to create a process flow diagram.',
    question: 'What must the flow diagram include?',
    options: [
      { text: 'Just receiving, storage, and service', correct: false, explanation: 'Must show all steps where contamination could occur.' },
      { text: 'Every step from receiving through service: receiving, storage, prep, cooking, cooling, reheating, holding, serving', correct: true, explanation: 'Correct! Flow diagram must show all process steps in sequence: receiving, storage, thawing, prep, cooking, cooling, cold/hot holding, reheating, serving - identifying all points where hazards can occur.' },
      { text: 'Only steps where cooking happens', correct: false, explanation: 'Must include all steps, not just cooking, to identify all hazard points.' },
      { text: 'Just the critical control points', correct: false, explanation: 'Must show all steps first, then identify which are CCPs.' }
    ]
  },
  {
    id: 48,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Dishwasher Machine Monitoring',
    situation: 'Your commercial dishwasher sanitizes using high-temp water. Health inspector asks about monitoring.',
    question: 'What monitoring is required for high-temp dishwashers?',
    options: [
      { text: 'No monitoring - machine does everything automatically', correct: false, explanation: 'Must verify machine reaches proper temps.' },
      { text: 'Check final rinse temp reaches 180°F (or per manufacturer), verify pressure, check detergent/sanitizer levels daily', correct: true, explanation: 'Correct! High-temp dishwasher requires: final rinse temp 180°F minimum (or per manufacturer spec), proper water pressure, adequate detergent, clean machine, maximum temperature indicator or thermometer.' },
      { text: 'Just run a test cycle once per week', correct: false, explanation: 'Must verify proper operation daily or each time used.' },
      { text: 'Only check temperature if dishes feel cold', correct: false, explanation: 'Must proactively monitor temps every use, not react to problems.' }
    ]
  },
  {
    id: 49,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Walk-in Cooler Temperature',
    situation: 'Walk-in cooler thermometer reads 44°F this morning. The door was accidentally left slightly ajar overnight.',
    question: 'What must you do?',
    options: [
      { text: 'Close door and monitor through the day', correct: false, explanation: 'Must take immediate action on potentially compromised food.' },
      { text: 'Check each food item\'s temp, discard TCS foods over 41°F for more than 4 hours, document incident', correct: true, explanation: 'Correct! Measure temps of stored foods, particularly TCS items. Discard foods held at 41-70°F for over 4 hours. Document incident, times, temps, foods discarded, and corrective actions taken.' },
      { text: 'Reduce cooler temp to 38°F to compensate', correct: false, explanation: 'Cannot undo time in danger zone. Must evaluate each food item.' },
      { text: 'Everything is fine since cooler is below 45°F', correct: false, explanation: '44°F is above required 41°F maximum - food safety compromised.' }
    ]
  },
  {
    id: 50,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Sore Throat with Fever',
    situation: 'A prep cook calls in with a sore throat and fever of 101°F. They work in a nursing home kitchen (HSP facility).',
    question: 'What action must you take?',
    options: [
      { text: 'Restrict to non-food tasks', correct: false, explanation: 'HSP facilities require exclusion for sore throat with fever.' },
      { text: 'Exclude from work until medical clearance and symptom-free', correct: true, explanation: 'Correct! For HSP facilities (nursing homes, hospitals, daycares), sore throat with fever requires EXCLUSION (not just restriction). Cannot return without medical clearance and being symptom-free.' },
      { text: 'Let them work with mask', correct: false, explanation: 'Mask doesn\'t prevent Strep transmission. Must exclude in HSP facilities.' },
      { text: 'Exclude for 24 hours then can return', correct: false, explanation: 'HSP requires medical clearance, not just time period.' }
    ]
  },
  {
    id: 51,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Stuffed Pork Chops',
    situation: 'You\'re preparing stuffed pork chops with a breadcrumb and vegetable stuffing for a special dinner service.',
    question: 'What internal temperature must the stuffed pork chops reach?',
    options: [
      { text: '145°F for 15 seconds', correct: false, explanation: 'Stuffed foods require higher temperature due to contamination risk.' },
      { text: '155°F for 17 seconds', correct: false, explanation: 'This is for ground meat, but stuffed foods need higher temp.' },
      { text: '165°F for 1 second', correct: true, explanation: 'Correct! All stuffed foods, including stuffed meat, must reach 165°F because stuffing can introduce pathogens into the center.' },
      { text: '135°F if pork is pre-cooked', correct: false, explanation: 'Stuffed items always require 165°F regardless of pre-cooking.' }
    ]
  },
  {
    id: 52,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Quaternary Ammonium Sanitizer',
    situation: 'You\'re setting up the sanitizer bucket for wiping cloths using quaternary ammonium (quat) sanitizer.',
    question: 'What is the correct concentration and temperature?',
    options: [
      { text: '50-100 ppm at any temperature', correct: false, explanation: 'Wrong concentration and temp requirement for quat.' },
      { text: '200-400 ppm at 75°F or higher', correct: true, explanation: 'Correct! Quat sanitizer requires 200-400 ppm concentration at minimum 75°F water temperature. Test with quat test strips. Follow manufacturer instructions.' },
      { text: '100-200 ppm at 171°F', correct: false, explanation: 'Wrong concentration and temperature too high for quat.' },
      { text: 'Follow label, temperature doesn\'t matter', correct: false, explanation: 'Temperature is critical - quat requires minimum 75°F to be effective.' }
    ]
  },
  {
    id: 53,
    category: 'Receiving & Storage',
    icon: Refrigerator,
    color: 'blue',
    title: 'Milk Expiration Dates',
    situation: 'You have multiple gallons of milk in the cooler with different dates: "Sell by May 1", "Use by May 3", "Best by May 5".',
    question: 'Which date determines when milk must be discarded?',
    options: [
      { text: 'Sell by date - cannot use after May 1', correct: false, explanation: 'Sell by is for retail, not necessarily food safety.' },
      { text: 'Use by date - this is the safety date, discard after May 3', correct: true, explanation: 'Correct! "Use by" is the last date for peak quality and safety. "Sell by" is for retail management. "Best by" is quality, not safety. Follow use-by date or ready-to-eat TCS 7-day rule, whichever is sooner.' },
      { text: 'Best by date - quality determines safety', correct: false, explanation: 'Best by indicates quality, not food safety limit.' },
      { text: 'Ignore dates - smell test is reliable', correct: false, explanation: 'Must follow date marking. Pathogens don\'t always cause off odors.' }
    ]
  },
  {
    id: 54,
    category: 'HACCP',
    icon: Target,
    color: 'purple',
    title: 'Critical Limit Deviation',
    situation: 'Your HACCP plan sets 165°F as critical limit for chicken. A batch tests at 160°F.',
    question: 'What corrective action is required?',
    options: [
      { text: 'Note on log and serve anyway - close enough', correct: false, explanation: 'Cannot serve food that didn\'t meet critical limit.' },
      { text: 'Continue cooking to 165°F, hold 1 second, then can serve. Document deviation and corrective action.', correct: true, explanation: 'Correct! When critical limit not met: continue cooking to proper temp, document deviation, record corrective action, investigate root cause, retrain staff if needed, and adjust process to prevent recurrence.' },
      { text: 'Discard all chicken immediately', correct: false, explanation: 'Can be salvaged by continuing to cook to proper temperature.' },
      { text: 'Reduce critical limit to 160°F for future', correct: false, explanation: 'Cannot change critical limits based on convenience - they\'re based on food safety science.' }
    ]
  },
  {
    id: 55,
    category: 'Pest Control',
    icon: AlertTriangle,
    color: 'red',
    title: 'Signs of Rodent Activity',
    situation: 'During pre-opening inspection, you find gnaw marks on cardboard boxes in dry storage.',
    question: 'What are the immediate steps?',
    options: [
      { text: 'Set traps and continue operations', correct: false, explanation: 'Only licensed PCO can set traps, and must address contamination.' },
      { text: 'Inspect all food for contamination, discard affected items, contact PCO immediately, identify entry points, document', correct: true, explanation: 'Correct! Inspect and discard contaminated food, clean/sanitize area, contact licensed PCO immediately, seal entry points, remove attractants (food, water, shelter), document incident with photos.' },
      { text: 'Move all food away from area and monitor', correct: false, explanation: 'Active infestation requires immediate professional intervention.' },
      { text: 'Buy rodent poison and apply yourself', correct: false, explanation: 'Illegal and dangerous - only licensed PCO can apply rodenticides in food establishments.' }
    ]
  },
  {
    id: 56,
    category: 'Personal Hygiene',
    icon: Users,
    color: 'green',
    title: 'Eating and Drinking in Kitchen',
    situation: 'During a long shift, a cook keeps a water bottle at their station and takes sips while working.',
    question: 'Is this acceptable?',
    options: [
      { text: 'Yes, staying hydrated is important', correct: false, explanation: 'Must follow specific rules for drinks in food prep areas.' },
      { text: 'Yes, if bottle has lid and straw, kept in designated area away from food/prep surfaces', correct: true, explanation: 'Correct! Employee beverages in prep areas must: have lid/straw, be in designated area away from food prep surfaces, be handled with clean hands, and labeled with employee name. No open cups.' },
      { text: 'No drinking allowed anywhere in kitchen', correct: false, explanation: 'Allowed with proper containers and location protocols.' },
      { text: 'Any drink is fine as long as hands are washed after', correct: false, explanation: 'Container type and location are critical - must have lid and be away from food.' }
    ]
  },
  {
    id: 57,
    category: 'Reheating',
    icon: ThermometerSun,
    color: 'red',
    title: 'Commercial Microwave for Reheating',
    situation: 'You\'re reheating individual portions of lasagna in a commercial microwave for immediate service.',
    question: 'What special considerations apply to microwave reheating?',
    options: [
      { text: 'Same as other methods - just reach 165°F', correct: false, explanation: 'Microwaves require additional steps due to uneven heating.' },
      { text: 'Heat to 165°F, cover during heating, rotate or stir halfway through, let stand covered 2 minutes', correct: true, explanation: 'Correct! Microwave reheating: cover to retain moisture, rotate or stir midway for even heating, reach 165°F throughout, let stand covered 2 minutes for heat distribution, verify temp after standing time.' },
      { text: 'Use highest power setting to save time', correct: false, explanation: 'May cause uneven heating with cold spots. Must follow proper procedure.' },
      { text: 'Not approved for reheating food for service', correct: false, explanation: 'Microwaves are approved if proper procedures followed.' }
    ]
  },
  {
    id: 58,
    category: 'Cleaning & Sanitizing',
    icon: Droplets,
    color: 'cyan',
    title: 'Master Cleaning Schedule',
    situation: 'Health inspector asks to see your master cleaning schedule.',
    question: 'What information must this schedule include?',
    options: [
      { text: 'Just list of equipment to be cleaned', correct: false, explanation: 'Schedule must be much more detailed.' },
      { text: 'What to clean, who cleans it, when/how often, how to clean it, chemicals used, verification method', correct: true, explanation: 'Correct! Master cleaning schedule includes: items to clean, responsible person, frequency, detailed procedure, chemicals/concentrations, tools needed, and how cleaning is verified. Sign-off system for accountability.' },
      { text: 'Only need schedule for weekly deep cleaning', correct: false, explanation: 'Should cover all cleaning activities, not just weekly tasks.' },
      { text: 'Generic schedule from internet is acceptable', correct: false, explanation: 'Must be customized to your specific facility, equipment, and operations.' }
    ]
  },
  {
    id: 59,
    category: 'Storing',
    icon: Refrigerator,
    color: 'blue',
    title: 'Thawing Methods',
    situation: 'You need to thaw frozen chicken breasts for tomorrow\'s lunch service.',
    question: 'Which thawing methods are acceptable?',
    options: [
      { text: 'Leave on counter overnight to thaw', correct: false, explanation: 'Counter thawing is dangerous - outer portions enter danger zone.' },
      { text: 'Refrigerator at 41°F or lower, under cold running water (70°F or lower), microwave if cooking immediately, or as part of cooking process', correct: true, explanation: 'Correct! Safe thawing: refrigerator 41°F or lower, running water 70°F or lower (submerged), microwave if cooking immediately after, or cook from frozen. Never at room temp.' },
      { text: 'Warm water bath for faster thawing', correct: false, explanation: 'Water must be 70°F or lower and running continuously.' },
      { text: 'In refrigerator today, finish on counter tonight', correct: false, explanation: 'Cannot complete thawing at room temp - must stay in fridge or use other approved method.' }
    ]
  },
  {
    id: 60,
    category: 'Cooking',
    icon: Flame,
    color: 'orange',
    title: 'Thermometer Calibration',
    situation: 'You\'re checking accuracy of your food thermometer by placing it in ice water.',
    question: 'What temperature should it read to be properly calibrated?',
    options: [
      { text: '0°F or 0°C', correct: false, explanation: 'Ice water should be 32°F, not 0°F (that\'s freezer temp).' },
      { text: '32°F or 0°C', correct: true, explanation: 'Correct! Ice-point method: thermometer in ice-water mixture should read 32°F (0°C). Boiling-point method: should read 212°F (100°C) at sea level. Calibrate if off by 2°F or more, or per manufacturer instructions.' },
      { text: '40°F or 4°C', correct: false, explanation: 'This is refrigeration temp, not ice water.' },
      { text: '212°F or 100°C', correct: false, explanation: 'This is boiling point, not ice water freezing point.' }
    ]
  }
];

export default function Scenarios() {
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const categoryColors = {
    Cooking: 'from-orange-400 to-red-500',
    Storing: 'from-blue-400 to-cyan-500',
    Reheating: 'from-red-500 to-pink-500',
    'Personal Hygiene': 'from-green-400 to-emerald-500',
    'Pest Control': 'from-red-600 to-rose-600',
    'Cleaning & Sanitizing': 'from-cyan-400 to-blue-500',
    'HACCP': 'from-purple-500 to-indigo-600',
    'Receiving & Storage': 'from-blue-500 to-indigo-500'
  };

  const handleStartScenario = (scenario) => {
    setCurrentScenario(scenario);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswerSelect = (optionIndex) => {
    if (showExplanation) return;
    
    setSelectedAnswer(optionIndex);
    setShowExplanation(true);
    
    const isCorrect = currentScenario.options[optionIndex].correct;
    if (!completedScenarios.includes(currentScenario.id)) {
      setCompletedScenarios([...completedScenarios, currentScenario.id]);
      setScore({
        correct: score.correct + (isCorrect ? 1 : 0),
        total: score.total + 1
      });
    }
  };

  const handleNext = () => {
    const currentIndex = scenarios.findIndex(s => s.id === currentScenario.id);
    const nextScenario = scenarios[currentIndex + 1];
    if (nextScenario) {
      handleStartScenario(nextScenario);
    } else {
      setCurrentScenario(null);
    }
  };

  if (currentScenario) {
    const Icon = currentScenario.icon;
    const isCorrect = selectedAnswer !== null && currentScenario.options[selectedAnswer].correct;

    return (
      <div className="min-h-screen bg-sky-100">
        <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button
              onClick={() => setCurrentScenario(null)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Scenarios
            </button>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${categoryColors[currentScenario.category]} border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{currentScenario.category} Scenario</p>
                  <h1 className="text-xl font-bold text-slate-800">{currentScenario.title}</h1>
                </div>
              </div>
              {score.total > 0 && (
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#5B21B6]">
                    {Math.round((score.correct / score.total) * 100)}%
                  </p>
                  <p className="text-xs text-slate-500">{score.correct}/{score.total} correct</p>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6"
          >
            <div className="mb-6">
              <div className="inline-block bg-sky-100 border-2 border-black px-3 py-1 mb-4">
                <p className="text-sm font-bold text-slate-800">THE SITUATION</p>
              </div>
              <p className="text-lg text-slate-700 mb-6">{currentScenario.situation}</p>
              
              <div className="inline-block bg-purple-100 border-2 border-black px-3 py-1 mb-4">
                <p className="text-sm font-bold text-slate-800">YOUR DECISION</p>
              </div>
              <p className="text-xl font-bold text-slate-800">{currentScenario.question}</p>
            </div>

            <div className="space-y-3">
              {currentScenario.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 border-4 border-black transition-all ${
                    selectedAnswer === index
                      ? option.correct
                        ? 'bg-green-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-red-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : showExplanation && option.correct
                      ? 'bg-green-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-sky-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-sky-400 border-2 border-black flex items-center justify-center flex-shrink-0">
                      {showExplanation ? (
                        option.correct ? (
                          <CheckCircle className="w-5 h-5 text-green-700" />
                        ) : selectedAnswer === index ? (
                          <XCircle className="w-5 h-5 text-red-700" />
                        ) : (
                          <span className="font-bold text-black">{String.fromCharCode(65 + index)}</span>
                        )
                      ) : (
                        <span className="font-bold text-black">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 mb-2">{option.text}</p>
                      {showExplanation && (selectedAnswer === index || option.correct) && (
                        <p className="text-sm text-slate-600 mt-2 pt-2 border-t-2 border-slate-300">
                          {option.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 ${
                isCorrect ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {isCorrect ? (
                  <>
                    <CheckCircle className="w-8 h-8 text-green-700" />
                    <h3 className="text-2xl font-bold text-green-800">Correct!</h3>
                  </>
                ) : (
                  <>
                    <XCircle className="w-8 h-8 text-red-700" />
                    <h3 className="text-2xl font-bold text-red-800">Incorrect</h3>
                  </>
                )}
              </div>
              <p className="text-slate-700 mb-4">
                {isCorrect 
                  ? "Great job! You made the right food safety decision."
                  : "This decision would put food safety at risk. Review the correct answer above."}
              </p>
              <Button
                onClick={handleNext}
                className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
              >
                {scenarios.findIndex(s => s.id === currentScenario.id) < scenarios.length - 1 ? (
                  <>
                    Next Scenario
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  'Back to Overview'
                )}
              </Button>
            </motion.div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Food Safety Scenarios</h1>
              <p className="text-sm text-slate-500">Real-world cooking, storing, and reheating compliance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {score.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Your Progress</h2>
                <p className="text-slate-600">
                  {completedScenarios.length} of {scenarios.length} scenarios completed
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-[#5B21B6] mb-1">
                  {Math.round((score.correct / score.total) * 100)}%
                </p>
                <p className="text-sm text-slate-600">{score.correct} correct out of {score.total}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenarios.map((scenario, index) => {
            const Icon = scenario.icon;
            const isCompleted = completedScenarios.includes(scenario.id);
            
            return (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => handleStartScenario(scenario)}
                  className="w-full text-left bg-white border-4 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] overflow-hidden group"
                >
                  <div className={`bg-gradient-to-br ${categoryColors[scenario.category]} p-4 border-b-4 border-black`}>
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="w-8 h-8 text-white" />
                      {isCompleted && (
                        <CheckCircle className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <p className="text-white text-sm font-bold">{scenario.category}</p>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-slate-800 mb-2">{scenario.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{scenario.situation}</p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 bg-amber-50 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Why Practice Scenarios?</h3>
              <p className="text-sm text-slate-600">
                The ServSafe exam tests your ability to make real-world decisions. These scenarios mirror actual situations you'll face in a kitchen, helping you understand not just the rules, but when and how to apply them correctly.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}