import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Calendar, ExternalLink, CheckCircle, Clock, MapPin, 
  Laptop, Building, Info, BookOpen 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ScheduleExam() {
  const examOptions = [
    {
      title: 'Online Proctored Exam',
      icon: Laptop,
      description: 'Take the exam from home with a live online proctor',
      duration: '2.5 hours',
      link: 'https://www.servsafe.com/access/SS/catalog/ProductDetail/SSONLINEXREM',
      benefits: [
        'Flexible scheduling',
        'Take from anywhere',
        'Live proctor supervision',
        'Instant results'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Testing Center Exam',
      icon: Building,
      description: 'Take the exam at a Pearson VUE Testing Center',
      duration: '2.5 hours',
      link: 'https://www.servsafe.com/access/ss/catalog/productdetail/ssonlinextce',
      benefits: [
        'Professional testing environment',
        'Available nationwide',
        'No technical setup needed',
        'Secure testing conditions'
      ],
      color: 'from-sky-500 to-sky-600'
    }
  ];

  const quickFacts = [
    { label: 'Exam Duration', value: '2.5 hours', icon: Clock },
    { label: 'Question Count', value: '90 questions', icon: BookOpen },
    { label: 'Passing Score', value: '75%', icon: CheckCircle },
    { label: 'Certification Validity', value: '5 years', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--celestial-gray))]">
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#5B21B6] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Schedule Your ServSafe Exam</h1>
              <p className="text-sm text-slate-500">Official certification exam information</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#5B21B6] to-purple-600 text-white px-6 py-6 border-b-4 border-black">
            <h2 className="text-2xl font-bold mb-2">Ready to Get Certified?</h2>
            <p className="text-purple-100">
              You've been preparing with Food Manager Pro. Now it's time to take the official ServSafe Manager Certification Exam.
            </p>
          </div>
          <div className="p-6">
            <div className="flex items-start gap-3 bg-amber-50 border-2 border-amber-200 p-4 mb-4">
              <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-slate-700">
                  <span className="font-bold">Important:</span> Food Manager Pro is a study and preparation tool. 
                  To earn your official ServSafe Manager Certification, you must register and take the exam through 
                  the official ServSafe website.
                </p>
              </div>
            </div>

            <a 
              href="https://www.servsafe.com/ServSafe-Manager/Get-Certified"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button className="bg-[#5B21B6] hover:bg-[#4C1D95] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
                Visit Official ServSafe Website
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4">Exam Quick Facts</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickFacts.map((fact, index) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + index * 0.05 }}
                className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center"
              >
                <div className="w-10 h-10 mx-auto mb-2 bg-sky-400 border-2 border-black flex items-center justify-center">
                  <fact.icon className="w-5 h-5 text-black" />
                </div>
                <p className="text-2xl font-bold text-[#5B21B6] mb-1">{fact.value}</p>
                <p className="text-xs text-slate-600">{fact.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Exam Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4">Choose Your Exam Format</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.1 }}
                className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${option.color} text-white px-6 py-4 border-b-4 border-black`}>
                  <div className="flex items-center gap-3 mb-2">
                    <option.icon className="w-6 h-6" />
                    <h4 className="font-bold text-lg">{option.title}</h4>
                  </div>
                  <p className="text-sm text-white/90">{option.description}</p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>Duration: {option.duration}</span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {option.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <a 
                    href={option.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button 
                      variant="outline" 
                      className="w-full bg-white hover:bg-gray-50 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold"
                    >
                      Learn More & Register
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4">Helpful Resources</h3>
          <div className="space-y-3">
            <a
              href="https://www.servsafe.com/ServSafe-Manager/Online-Proctor-Exam-Instructions"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border-2 border-slate-200 hover:border-[#5B21B6] hover:bg-purple-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Laptop className="w-5 h-5 text-[#5B21B6]" />
                <div>
                  <p className="font-semibold text-slate-800">Online Proctor Instructions</p>
                  <p className="text-xs text-slate-500">Step-by-step guide for online exam</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>

            <a
              href="https://www.pearsonvue.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border-2 border-slate-200 hover:border-[#5B21B6] hover:bg-purple-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#5B21B6]" />
                <div>
                  <p className="font-semibold text-slate-800">Find a Testing Center</p>
                  <p className="text-xs text-slate-500">Locate Pearson VUE centers near you</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>

            <a
              href="https://www.servsafe.com/ServSafe-Manager"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 border-2 border-slate-200 hover:border-[#5B21B6] hover:bg-purple-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-[#5B21B6]" />
                <div>
                  <p className="font-semibold text-slate-800">ServSafe Manager Program</p>
                  <p className="text-xs text-slate-500">Official program information</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </motion.div>

        {/* Before You Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500 border-2 border-black flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Before You Schedule</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Complete all 5 weeks of study material in Food Manager Pro</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Take multiple practice exams and score consistently above 75%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Review all flashcards and master key concepts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Have a valid government-issued photo ID ready for exam day</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}