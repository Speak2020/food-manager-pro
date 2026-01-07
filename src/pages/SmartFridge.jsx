import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Refrigerator, AlertTriangle, CheckCircle, 
  ChevronDown, Info, RotateCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Correct storage order (top to bottom)
const CORRECT_ORDER = [
  { 
    id: 'ready_to_eat', 
    name: 'Ready-to-Eat Food', 
    temp: 'No cooking needed',
    examples: 'Salads, deli meats, cooked foods',
    position: 1,
    color: 'bg-emerald-500'
  },
  { 
    id: 'seafood', 
    name: 'Seafood', 
    temp: 'Cook to 145°F',
    examples: 'Fish, shellfish, shrimp',
    position: 2,
    color: 'bg-sky-500'
  },
  { 
    id: 'whole_cuts', 
    name: 'Whole Cuts of Beef & Pork', 
    temp: 'Cook to 145°F',
    examples: 'Steaks, pork chops, roasts',
    position: 3,
    color: 'bg-orange-500'
  },
  { 
    id: 'ground_meat', 
    name: 'Ground Meat & Ground Fish', 
    temp: 'Cook to 155°F',
    examples: 'Ground beef, hamburger, ground turkey',
    position: 4,
    color: 'bg-amber-500'
  },
  { 
    id: 'poultry', 
    name: 'Whole & Ground Poultry', 
    temp: 'Cook to 165°F',
    examples: 'Chicken, turkey, duck',
    position: 5,
    color: 'bg-red-500'
  }
];

export default function SmartFridge() {
  const [items, setItems] = useState(CORRECT_ORDER);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  const checkArrangement = (newItems) => {
    // Check if poultry is above ready-to-eat
    const poultryIndex = newItems.findIndex(item => item.id === 'poultry');
    const readyToEatIndex = newItems.findIndex(item => item.id === 'ready_to_eat');
    
    if (poultryIndex < readyToEatIndex) {
      setShowWarning(true);
      setWarningMessage('⚠️ CRITICAL HAZARD: Poultry CANNOT be stored above ready-to-eat food! Raw poultry juices could drip down and contaminate food that will not be cooked.');
      return false;
    }

    // Check for other violations
    const violations = [];
    newItems.forEach((item, index) => {
      const correctItem = CORRECT_ORDER.find(c => c.id === item.id);
      if (correctItem.position !== index + 1) {
        violations.push(item.name);
      }
    });

    if (violations.length > 0) {
      setShowWarning(true);
      setWarningMessage(`⚠️ Storage violation detected: ${violations.join(', ')} not in correct position. Foods must be stored by cooking temperature - highest temp at bottom.`);
      return false;
    }

    setShowWarning(false);
    setWarningMessage('');
    return true;
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newItems = Array.from(items);
    const [reorderedItem] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reorderedItem);

    setItems(newItems);
    checkArrangement(newItems);
  };

  const resetToCorrect = () => {
    setItems(CORRECT_ORDER);
    setShowWarning(false);
    setWarningMessage('');
  };

  const scramble = () => {
    const shuffled = [...CORRECT_ORDER].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    checkArrangement(shuffled);
  };

  const isCorrect = items.every((item, index) => {
    const correctItem = CORRECT_ORDER.find(c => c.id === item.id);
    return correctItem.position === index + 1;
  });

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1600&q=80" 
            alt="Professional kitchen"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 py-4 relative z-10">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Refrigerator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Smart Fridge Storage</h1>
              <p className="text-sm text-slate-500">Prevent cross-contamination with proper cooler organization</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        {/* Warning Alert */}
        <AnimatePresence>
          {showWarning && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-6 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-500 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-red-600 mb-2">Safety Violation!</h3>
                  <p className="text-slate-800 font-medium">{warningMessage}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Message */}
        {isCorrect && !showWarning && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-6 bg-sky-400 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <CheckCircle className="w-6 h-6 text-black" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-black mb-2">Perfect Storage!</h3>
                <p className="text-black">All items are stored in the correct order to prevent cross-contamination.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Instructions */}
        <div className="mb-6 p-6 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3 mb-4">
            <Info className="w-5 h-5 text-[#5B21B6]" />
            <h2 className="font-bold text-lg">How to Use</h2>
          </div>
          <p className="text-slate-700 mb-3">
            Drag and drop the food items to arrange them in the correct order from top to bottom. 
            Foods are stored by their required cooking temperature - highest temperature goes at the bottom.
          </p>
          <div className="flex gap-3">
            <Button 
              onClick={scramble}
              className="bg-white hover:bg-gray-100 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              <RotateCw className="w-4 h-4 mr-2" />
              Practice Mode
            </Button>
            <Button 
              onClick={resetToCorrect}
              className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              Show Correct Order
            </Button>
          </div>
        </div>

        {/* The Fridge */}
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Walk-In Cooler</h2>
            <div className="text-sm font-bold bg-sky-400 px-3 py-1 border-2 border-black">
              ≤41°F
            </div>
          </div>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="fridge">
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`space-y-3 min-h-[500px] p-4 border-4 border-dashed ${
                    snapshot.isDraggingOver ? 'border-[#5B21B6] bg-purple-50' : 'border-gray-300 bg-gray-50'
                  }`}
                >
                  {items.map((item, index) => {
                    const correctItem = CORRECT_ORDER.find(c => c.id === item.id);
                    const isInCorrectPosition = correctItem.position === index + 1;

                    return (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`${snapshot.isDragging ? 'opacity-50' : ''}`}
                          >
                            <div className={`p-4 ${item.color} border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${snapshot.isDragging ? 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]' : ''} cursor-move`}>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center font-bold text-black">
                                    {index + 1}
                                  </div>
                                  <div>
                                    <h3 className="font-bold text-white">{item.name}</h3>
                                    <p className="text-xs text-white/80">{item.temp}</p>
                                  </div>
                                </div>
                                {isInCorrectPosition ? (
                                  <CheckCircle className="w-5 h-5 text-white" />
                                ) : (
                                  <AlertTriangle className="w-5 h-5 text-white" />
                                )}
                              </div>
                              <p className="text-sm text-white/90">{item.examples}</p>
                            </div>
                            
                            {index < items.length - 1 && (
                              <div className="flex justify-center py-2">
                                <ChevronDown className="w-5 h-5 text-gray-400" />
                              </div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        {/* Why This Order */}
        <div className="mt-8 bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-bold text-lg mb-4">Why This Order?</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#5B21B6] border-2 border-black flex items-center justify-center text-white font-bold flex-shrink-0">
                1
              </div>
              <p className="text-slate-700 text-sm">
                <strong>Ready-to-eat food on top</strong> - These foods will not be cooked, so they must be protected from any contamination.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#5B21B6] border-2 border-black flex items-center justify-center text-white font-bold flex-shrink-0">
                2
              </div>
              <p className="text-slate-700 text-sm">
                <strong>Stored by cooking temperature</strong> - Foods requiring higher cooking temps go lower because if juices drip, the food below will be cooked to a higher temperature anyway.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#5B21B6] border-2 border-black flex items-center justify-center text-white font-bold flex-shrink-0">
                3
              </div>
              <p className="text-slate-700 text-sm">
                <strong>Poultry at the bottom</strong> - Requires the highest cooking temperature (165°F), so it goes on the bottom shelf to prevent its juices from contaminating anything else.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}