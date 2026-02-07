import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HazardIdentification({ scenario, hazards, onComplete }) {
  const [items, setItems] = useState(hazards.map(h => ({ ...h, zone: 'bank' })));
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const zones = [
    { id: 'biological', name: 'Biological', color: 'bg-red-400', icon: '🦠' },
    { id: 'chemical', name: 'Chemical', color: 'bg-amber-400', icon: '⚗️' },
    { id: 'physical', name: 'Physical', color: 'bg-blue-400', icon: '🔧' }
  ];

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const itemId = result.draggableId;
    const newZone = result.destination.droppableId;

    setItems(items.map(item => 
      item.id === itemId ? { ...item, zone: newZone } : item
    ));
  };

  const handleSubmit = () => {
    const correctCount = items.filter(item => item.zone === item.correctZone && item.zone !== 'bank').length;
    const totalPlaced = items.filter(item => item.zone !== 'bank').length;
    setScore(correctCount);
    setShowResults(true);
    if (onComplete) onComplete(correctCount, items.length);
  };

  const handleReset = () => {
    setItems(hazards.map(h => ({ ...h, zone: 'bank' })));
    setShowResults(false);
    setScore(0);
  };

  const placedCount = items.filter(i => i.zone !== 'bank').length;

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h3 className="text-xl font-bold text-slate-800">Hazard Identification</h3>
        </div>
        <p className="text-sm text-slate-600 bg-sky-50 border-2 border-sky-200 p-3">
          📋 <span className="font-bold">Scenario:</span> {scenario}
        </p>
      </div>

      {showResults ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className={`border-4 border-black p-6 mb-6 text-center ${
            score === items.length ? 'bg-green-400' : 'bg-amber-50'
          }`}>
            <div className="w-16 h-16 mx-auto mb-3 bg-white border-2 border-black flex items-center justify-center">
              {score === items.length ? (
                <Trophy className="w-8 h-8 text-green-600" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-amber-600" />
              )}
            </div>
            <h4 className="text-2xl font-bold text-slate-800 mb-2">
              {score === items.length ? 'Perfect! 🎉' : 'Good Try!'}
            </h4>
            <p className="text-lg font-bold text-slate-700">
              {score}/{items.length} Correct
            </p>
          </div>

          <div className="space-y-3 mb-6">
            {items.map((item, idx) => {
              const isCorrect = item.zone === item.correctZone && item.zone !== 'bank';
              return (
                <div key={idx} className={`p-3 border-2 ${
                  isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
                }`}>
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-600 mt-1">
                        {isCorrect ? (
                          <span className="text-green-700">✓ Correctly identified as <span className="font-bold">{item.correctZone}</span></span>
                        ) : (
                          <span className="text-red-700">
                            Should be <span className="font-bold">{item.correctZone}</span>
                            {item.zone !== 'bank' && ` (you selected ${item.zone})`}
                          </span>
                        )}
                      </p>
                      {item.explanation && (
                        <p className="text-xs text-slate-600 mt-1 italic">{item.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            onClick={handleReset}
            className="w-full bg-sky-400 hover:bg-sky-500 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </motion.div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {zones.map(zone => (
              <Droppable key={zone.id} droppableId={zone.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`${zone.color} border-4 border-black p-4 min-h-48 ${
                      snapshot.isDraggingOver ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{zone.icon}</span>
                      <h4 className="font-bold text-black">{zone.name}</h4>
                    </div>
                    <div className="space-y-2">
                      {items.filter(item => item.zone === zone.id).map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white border-2 border-black p-2 cursor-move ${
                                snapshot.isDragging ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''
                              }`}
                            >
                              <p className="text-sm font-medium text-slate-800">{item.name}</p>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            ))}
          </div>

          {/* Hazard Bank */}
          <Droppable droppableId="bank">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`bg-slate-100 border-4 border-black p-4 mb-6 min-h-32 ${
                  snapshot.isDraggingOver ? 'bg-slate-200' : ''
                }`}
              >
                <h4 className="font-bold text-slate-800 mb-3">Hazard Bank (Drag items above)</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {items.filter(item => item.zone === 'bank').map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`bg-white border-2 border-black p-2 cursor-move ${
                            snapshot.isDragging ? 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''
                          }`}
                        >
                          <p className="text-sm font-medium text-slate-800">{item.name}</p>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>

          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">
              {placedCount}/{items.length} hazards categorized
            </p>
            <Button
              onClick={handleSubmit}
              disabled={placedCount < items.length}
              className="bg-green-500 hover:bg-green-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              Check Answers
              <CheckCircle className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </DragDropContext>
      )}
    </div>
  );
}