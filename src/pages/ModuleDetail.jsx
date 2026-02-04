import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, PlayCircle, CheckCircle, Award, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const moduleData = {
  haccp: {
    title: 'HACCP Principles',
    videoUrl: 'https://www.youtube.com/embed/mFBNFvVGK5w',
    content: `**What is HACCP?**

Hazard Analysis and Critical Control Points (HACCP) is a systematic preventive approach to food safety. It identifies physical, chemical, and biological hazards in production processes that can cause the finished product to be unsafe.

**The 7 Principles:**

1. **Conduct a Hazard Analysis**
   - Identify potential hazards
   - Assess severity and likelihood
   - Determine preventive measures

2. **Identify Critical Control Points (CCPs)**
   - Points where hazards can be prevented, eliminated, or reduced
   - Examples: cooking, cooling, receiving

3. **Establish Critical Limits**
   - Maximum/minimum values for safety
   - Temperature, time, pH, etc.

4. **Establish Monitoring Procedures**
   - Regular observations and measurements
   - Document who, what, when, where, how

5. **Establish Corrective Actions**
   - Steps to take when critical limits are not met
   - Prevent unsafe food from reaching consumers

6. **Establish Verification Procedures**
   - Confirm HACCP system is working
   - Review records, calibrate equipment

7. **Establish Record-Keeping and Documentation**
   - Maintain records of monitoring
   - Document the HACCP plan`,
    quiz: [
      {
        question: 'What does HACCP stand for?',
        options: ['Hazard Analysis Critical Control Points', 'Hazard Assessment Critical Control Process', 'Health Analysis Critical Control Points', 'Hazard Analysis Control Check Points'],
        correct: 0
      },
      {
        question: 'How many principles are in HACCP?',
        options: ['5', '6', '7', '8'],
        correct: 2
      },
      {
        question: 'What is a Critical Control Point (CCP)?',
        options: ['A place to store food', 'A point where hazards can be prevented or eliminated', 'A temperature measurement', 'A cleaning station'],
        correct: 1
      },
      {
        question: 'Which is an example of a CCP?',
        options: ['Sweeping the floor', 'Cooking chicken to 165°F', 'Ordering supplies', 'Scheduling staff'],
        correct: 1
      },
      {
        question: 'What should you do when a critical limit is NOT met?',
        options: ['Ignore it', 'Take corrective action immediately', 'Wait and see', 'Serve the food anyway'],
        correct: 1
      }
    ]
  },
  temperature_control: {
    title: 'Temperature Control',
    videoUrl: 'https://www.youtube.com/embed/Vfv5CiD_QXM',
    content: `**Why Temperature Control Matters**

Bacteria grow rapidly in the "Danger Zone" between 41°F and 135°F. Proper temperature control is your best defense against foodborne illness.

**Critical Cooking Temperatures:**

• **165°F** - Poultry, stuffing, reheated leftovers
• **155°F** - Ground meat, injected meat
• **145°F** - Whole cuts of meat, seafood, eggs

**Two-Stage Cooling:**

**Stage 1:** Cool from 135°F to 70°F within **2 hours**
**Stage 2:** Cool from 70°F to 41°F within **4 additional hours**

**Cooling Methods:**
- Ice bath (most effective)
- Shallow containers (less than 4 inches deep)
- Ice paddle or cooling wands
- Blast chiller

**Hot and Cold Holding:**

• **Hot Holding:** 135°F or higher
• **Cold Holding:** 41°F or lower

**Reheating:**
Food must reach **165°F within 2 hours**

**Thermometer Calibration:**

Use the ice-point method (32°F) or boiling-point method (212°F at sea level) to verify accuracy. Calibrate regularly.`,
    quiz: [
      {
        question: 'What is the temperature Danger Zone?',
        options: ['32°F - 100°F', '41°F - 135°F', '50°F - 150°F', '40°F - 140°F'],
        correct: 1
      },
      {
        question: 'What is the minimum internal cooking temperature for poultry?',
        options: ['145°F', '155°F', '165°F', '175°F'],
        correct: 2
      },
      {
        question: 'In Stage 1 of cooling, food must go from 135°F to 70°F in how long?',
        options: ['1 hour', '2 hours', '4 hours', '6 hours'],
        correct: 1
      },
      {
        question: 'What temperature must food reach when reheating?',
        options: ['145°F', '155°F', '165°F', '175°F'],
        correct: 2
      },
      {
        question: 'Hot food must be held at what minimum temperature?',
        options: ['125°F', '135°F', '145°F', '155°F'],
        correct: 1
      }
    ]
  },
  cross_contamination: {
    title: 'Cross-Contamination Prevention',
    videoUrl: 'https://www.youtube.com/embed/2Jge_s0YqV8',
    content: `**What is Cross-Contamination?**

Cross-contamination occurs when harmful bacteria or allergens are transferred from one food, surface, or person to another. It's one of the leading causes of foodborne illness.

**Types of Cross-Contamination:**

1. **Food-to-Food**
   - Raw meat dripping onto ready-to-eat foods
   - Using same utensils for raw and cooked foods

2. **Equipment-to-Food**
   - Unwashed cutting boards
   - Dirty slicers or grinders

3. **People-to-Food**
   - Touching ready-to-eat food with bare hands
   - Not washing hands after handling raw food

**Prevention Strategies:**

**Storage Hierarchy:**
Store foods based on cooking temperature (lowest temp on top):
1. Ready-to-eat foods (TOP)
2. Seafood
3. Whole cuts of meat
4. Ground meat
5. Poultry (BOTTOM)

**Color Coding System:**
- Red: Raw meat
- Yellow: Raw poultry
- Green: Produce
- Blue: Seafood
- White: Dairy/ready-to-eat

**Separate Equipment:**
Use dedicated cutting boards, knives, and prep areas for:
- Raw proteins
- Ready-to-eat foods
- Allergen-free items

**Proper Cleaning:**
Clean and sanitize between tasks, especially after handling raw proteins.`,
    quiz: [
      {
        question: 'What is cross-contamination?',
        options: ['Mixing ingredients', 'Transfer of harmful bacteria between foods/surfaces', 'Cooking at wrong temperature', 'Improper storage'],
        correct: 1
      },
      {
        question: 'Where should raw chicken be stored in the refrigerator?',
        options: ['Top shelf', 'Middle shelf', 'Bottom shelf', 'Door'],
        correct: 2
      },
      {
        question: 'What color cutting board is typically used for raw poultry?',
        options: ['Red', 'Yellow', 'Green', 'White'],
        correct: 1
      },
      {
        question: 'When must you wash and sanitize cutting boards?',
        options: ['Once per day', 'Between each task', 'Only when visibly dirty', 'Once per week'],
        correct: 1
      },
      {
        question: 'Which is an example of food-to-food cross-contamination?',
        options: ['Dirty knife', 'Raw meat juice dripping onto lettuce', 'Unwashed hands', 'Rusty equipment'],
        correct: 1
      }
    ]
  }
};

export default function ModuleDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const moduleId = urlParams.get('id');
  const module = moduleData[moduleId];
  
  const [activeTab, setActiveTab] = useState('video');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime] = useState(Date.now());

  const queryClient = useQueryClient();

  const { data: progress } = useQuery({
    queryKey: ['moduleProgress', moduleId],
    queryFn: async () => {
      const modules = await base44.entities.TrainingModule.list();
      return modules.find(m => m.module_id === moduleId);
    }
  });

  const createProgressMutation = useMutation({
    mutationFn: (data) => base44.entities.TrainingModule.create(data),
    onSuccess: () => queryClient.invalidateQueries(['moduleProgress', moduleId])
  });

  const updateProgressMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.TrainingModule.update(id, data),
    onSuccess: () => queryClient.invalidateQueries(['moduleProgress', moduleId])
  });

  if (!module) {
    return <div className="min-h-screen bg-sky-100 flex items-center justify-center">
      <p className="text-slate-600">Module not found</p>
    </div>;
  }

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < module.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = async () => {
    const correctAnswers = selectedAnswers.filter((answer, idx) => answer === module.quiz[idx].correct).length;
    const finalScore = Math.round((correctAnswers / module.quiz.length) * 100);
    setScore(finalScore);
    setQuizCompleted(true);

    const timeSpent = Math.round((Date.now() - startTime) / 60000);

    if (finalScore >= 80) {
      const moduleData = {
        module_id: moduleId,
        completed: true,
        quiz_score: finalScore,
        completion_date: new Date().toISOString(),
        time_spent_minutes: timeSpent
      };

      if (progress) {
        await updateProgressMutation.mutateAsync({ id: progress.id, data: moduleData });
      } else {
        await createProgressMutation.mutateAsync(moduleData);
      }
    }
  };

  const downloadCertificate = async () => {
    try {
      const response = await base44.functions.invoke('generateModuleCertificate', {
        module_title: module.title,
        score
      });
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${module.title.replace(/\s+/g, '-')}-Certificate.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      alert('Failed to generate certificate. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-sky-100">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('TrainingModules')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Modules
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{module.title}</h1>
              <p className="text-sm text-slate-500">Interactive training module</p>
            </div>
            {progress?.completed && (
              <div className="bg-green-500 text-white px-4 py-2 border-2 border-black flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span className="font-bold">Completed</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="video">
              <PlayCircle className="w-4 h-4 mr-2" />
              Video
            </TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="quiz">Final Quiz</TabsTrigger>
          </TabsList>

          <TabsContent value="video">
            <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="aspect-video w-full">
                <iframe
                  src={module.videoUrl}
                  title={module.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-6">
                <p className="text-slate-700 mb-4">
                  Watch this video to learn the fundamentals. Take notes and review the content tab for detailed information.
                </p>
                <Button 
                  onClick={() => setActiveTab('content')}
                  className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Continue to Content
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content">
            <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="prose max-w-none">
                {module.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return <h3 key={idx} className="text-xl font-bold text-slate-800 mt-6 mb-3">{paragraph.replace(/\*\*/g, '')}</h3>;
                  }
                  if (paragraph.startsWith('•')) {
                    return <p key={idx} className="text-slate-700 ml-4">{paragraph}</p>;
                  }
                  return <p key={idx} className="text-slate-700 mb-4">{paragraph}</p>;
                })}
              </div>
              <div className="mt-8 pt-6 border-t-2 border-slate-200">
                <Button 
                  onClick={() => setActiveTab('quiz')}
                  className="bg-green-600 hover:bg-green-700 text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Take Final Quiz
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="quiz">
            {!quizStarted && !quizCompleted && (
              <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready for the Final Quiz?</h2>
                <p className="text-slate-600 mb-6">
                  You'll need to score 80% or higher to complete this module and earn your certificate.
                </p>
                <div className="bg-amber-50 border-2 border-amber-200 p-4 mb-6">
                  <p className="text-sm text-slate-700">
                    <strong>Format:</strong> {module.quiz.length} multiple-choice questions<br/>
                    <strong>Passing Score:</strong> 80% (4 out of 5 correct)
                  </p>
                </div>
                <Button 
                  onClick={() => setQuizStarted(true)}
                  className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Start Quiz
                </Button>
              </div>
            )}

            {quizStarted && !quizCompleted && (
              <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="mb-6">
                  <p className="text-sm text-slate-500 mb-2">Question {currentQuestion + 1} of {module.quiz.length}</p>
                  <div className="w-full h-2 bg-slate-200 border-2 border-black">
                    <div 
                      className="h-full bg-[#2E0854] transition-all"
                      style={{ width: `${((currentQuestion + 1) / module.quiz.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-6">
                  {module.quiz[currentQuestion].question}
                </h3>

                <div className="space-y-3 mb-8">
                  {module.quiz[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full text-left p-4 border-2 border-black transition-all ${
                        selectedAnswers[currentQuestion] === idx
                          ? 'bg-[#2E0854] text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <Button 
                  onClick={handleNextQuestion}
                  disabled={selectedAnswers[currentQuestion] === undefined}
                  className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  {currentQuestion < module.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </Button>
              </div>
            )}

            {quizCompleted && (
              <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center">
                {score >= 80 ? (
                  <>
                    <div className="w-20 h-20 bg-green-500 border-4 border-black mx-auto mb-4 flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-green-600 mb-2">Congratulations!</h2>
                    <p className="text-xl text-slate-700 mb-6">You scored {score}%</p>
                    <p className="text-slate-600 mb-8">
                      You've successfully completed the {module.title} training module!
                    </p>
                    <Button 
                      onClick={downloadCertificate}
                      className="bg-amber-500 hover:bg-amber-600 text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Certificate
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-red-500 border-4 border-black mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl text-white">✗</span>
                    </div>
                    <h2 className="text-3xl font-bold text-red-600 mb-2">Not Quite There</h2>
                    <p className="text-xl text-slate-700 mb-6">You scored {score}%</p>
                    <p className="text-slate-600 mb-8">
                      You need 80% or higher to pass. Review the content and try again!
                    </p>
                    <div className="flex gap-4 justify-center">
                      <Button 
                        onClick={() => setActiveTab('content')}
                        variant="outline"
                        className="border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                      >
                        Review Content
                      </Button>
                      <Button 
                        onClick={() => {
                          setQuizStarted(false);
                          setQuizCompleted(false);
                          setCurrentQuestion(0);
                          setSelectedAnswers([]);
                        }}
                        className="bg-[#2E0854] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
                      >
                        Retake Quiz
                      </Button>
                    </div>
                  </>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}