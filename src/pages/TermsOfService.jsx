import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-sky-100">
      {/* Header */}
      <header className="bg-white border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link 
            to={createPageUrl('Landing')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2E0854] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Terms of Service</h1>
              <p className="text-sm text-slate-500">Last updated: February 6, 2026</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Agreement to Terms</h2>
            <p className="text-slate-600 mb-6">
              These Terms of Service ("Terms") govern your access to and use of Food Manager Pro ("Service", "Platform", "we", "us", or "our"), operated by Speak Life Learning Academy. By accessing or using our Service, you agree to be bound by these Terms.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">1. Service Description</h2>
            <p className="text-slate-600 mb-4">
              Food Manager Pro is an online training platform designed to help food service professionals prepare for the ServSafe Manager Certification Exam. Our Service includes:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>5-week structured curriculum covering food safety topics</li>
              <li>Practice exams and quizzes</li>
              <li>Interactive flashcards and study tools</li>
              <li>Progress tracking and gamification features</li>
              <li>Smart kitchen tools and resources</li>
            </ul>
            <p className="text-slate-600 mb-6">
              <strong className="text-amber-900">Important Disclaimer:</strong> This platform is a study aid only. We do not administer the official ServSafe certification exam. We are not affiliated with, endorsed by, or officially connected with ServSafe or the National Restaurant Association. You must register for and take the official certification exam separately through an approved provider.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">2. Account Registration</h2>
            <p className="text-slate-600 mb-4">
              To access our Service, you must:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Provide accurate and complete registration information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Be at least 18 years old or have parental consent</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Be responsible for all activities under your account</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">3. Subscription and Payment Terms</h2>
            
            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Lifetime Access Plan</h3>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>One-time payment of $27 grants permanent access to all current and future platform features</li>
              <li>No recurring charges or subscription fees</li>
              <li>Access cannot be revoked except for violations of these Terms</li>
            </ul>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Payment Processing</h3>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>All payments are processed securely through Stripe</li>
              <li>Prices are in USD unless otherwise stated</li>
              <li>You authorize us to charge your payment method</li>
              <li>All sales are final unless otherwise required by law</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">4. Refund Policy</h2>
            <p className="text-slate-600 mb-4">
              We offer a 30-day money-back guarantee. If you are not satisfied with our Service within 30 days of purchase, contact us at support@foodmanagerpro.com for a full refund. After 30 days, all sales are final.
            </p>
            <p className="text-slate-600 mb-6">
              Refunds will not be issued for:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Accounts that have violated these Terms</li>
              <li>Users who have completed the entire curriculum and taken practice exams</li>
              <li>Requests made after the 30-day window</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">5. Intellectual Property</h2>
            <p className="text-slate-600 mb-4">
              All content, features, and functionality of the Service, including but not limited to text, graphics, logos, images, video, audio, software, and curriculum materials, are owned by Speak Life Learning Academy and protected by copyright, trademark, and other intellectual property laws.
            </p>
            <p className="text-slate-600 mb-6">
              You may not:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Copy, reproduce, or distribute any content without permission</li>
              <li>Share your account credentials with others</li>
              <li>Create derivative works from our content</li>
              <li>Use automated systems to scrape or download content</li>
              <li>Remove copyright or proprietary notices</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">6. User Conduct</h2>
            <p className="text-slate-600 mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Use the Service for any illegal purpose</li>
              <li>Violate any local, state, national, or international law</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Attempt to gain unauthorized access to the Service</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Transmit viruses, malware, or harmful code</li>
              <li>Impersonate another person or entity</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">7. No Guarantee of Results</h2>
            <p className="text-slate-600 mb-6">
              <strong>We do not guarantee that you will pass the ServSafe Manager Certification Exam.</strong> Your success depends on your individual effort, study habits, aptitude, and test-taking abilities. While our training materials are designed to prepare you for the exam, we cannot control the actual exam content, format, or your performance on test day.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">8. Disclaimers and Limitation of Liability</h2>
            <p className="text-slate-600 mb-4">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
            </p>
            <p className="text-slate-600 mb-6">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, SPEAK LIFE LEARNING ACADEMY SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM YOUR USE OF THE SERVICE.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">9. Account Termination</h2>
            <p className="text-slate-600 mb-4">
              We reserve the right to suspend or terminate your account at any time for:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Violation of these Terms</li>
              <li>Fraudulent or illegal activity</li>
              <li>Abuse of the Service or other users</li>
              <li>Non-payment of fees (if applicable)</li>
            </ul>
            <p className="text-slate-600 mb-6">
              Upon termination, your right to use the Service will immediately cease. Termination for cause will result in forfeiture of any fees paid.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">10. Modifications to Service</h2>
            <p className="text-slate-600 mb-6">
              We reserve the right to modify, suspend, or discontinue any part of the Service at any time with or without notice. We will not be liable to you or any third party for any modification, suspension, or discontinuation of the Service.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">11. Changes to Terms</h2>
            <p className="text-slate-600 mb-6">
              We may update these Terms from time to time. We will notify you of material changes by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the Service after changes constitutes acceptance of the new Terms.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">12. Governing Law</h2>
            <p className="text-slate-600 mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions. Any disputes arising from these Terms or the Service shall be resolved in the courts of competent jurisdiction.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">13. Contact Information</h2>
            <p className="text-slate-600 mb-4">
              For questions about these Terms, please contact us at:
            </p>
            <div className="bg-slate-50 border-2 border-slate-300 p-4 mb-6">
              <p className="text-slate-700 font-bold mb-2">Speak Life Learning Academy</p>
              <p className="text-slate-600">Email: support@foodmanagerpro.com</p>
            </div>

            <div className="bg-amber-50 border-4 border-amber-600 p-6 mt-8">
              <p className="text-sm text-slate-700">
                <strong className="text-amber-900">By using Food Manager Pro, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to={createPageUrl('Landing')}>
            <Button className="bg-[#2E0854] hover:bg-[#1e1b4b] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold">
              Back to Home
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-black py-6 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695cded23a519b78c3dfd462/de2948ad7_IMG_2060.jpeg"
            alt="Speak Life Learning Academy"
            className="h-8 w-auto mx-auto mb-2"
          />
          <p className="text-sm text-slate-600 mb-2">
            Powered by <span className="font-bold text-slate-800">Speak Life Learning Academy</span>
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
            <Link to={createPageUrl('PrivacyPolicy')} className="hover:text-slate-800 underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to={createPageUrl('TermsOfService')} className="hover:text-slate-800 underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}