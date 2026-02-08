import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PrivacyPolicy() {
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
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Privacy Policy</h1>
              <p className="text-sm text-slate-500">Last updated: February 6, 2026</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Introduction</h2>
            <p className="text-slate-600 mb-6">
              Speak Life Learning Academy ("we", "us", or "our") operates Food Manager Pro. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service. By using Food Manager Pro, you consent to the data practices described in this policy.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">1. Information We Collect</h2>
            
            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Personal Information</h3>
            <p className="text-slate-600 mb-4">
              When you register for our Service, we collect the minimum information necessary to provide you with a functional, personalized learning experience:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Email Address:</strong> Required for account login, password recovery, and important notifications</li>
              <li><strong>Password:</strong> Required for secure account access. Your password is encrypted and never stored in plain text</li>
              <li><strong>Full Name:</strong> Used to personalize your learning experience (e.g., "Welcome back, [Your Name]") and generate your completion certificates</li>
              <li><strong>Profile Information:</strong> Optional avatar, study preferences, and daily goals to enhance your experience</li>
              <li><strong>Payment Information:</strong> Processed securely through Stripe (we do not store credit card details)</li>
            </ul>
            <div className="bg-blue-50 border-2 border-blue-600 p-4 mb-6">
              <p className="text-sm text-slate-700">
                <strong className="text-blue-900">Why we collect this information:</strong> We only collect the data necessary to create your account, secure your access, personalize your learning journey, and issue certificates upon completion. We do not collect any unnecessary personal information.
              </p>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Usage Information</h3>
            <p className="text-slate-600 mb-4">
              We automatically collect information about your use of the Service:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Study Progress:</strong> Lessons completed, quiz scores, practice exam results</li>
              <li><strong>Learning Analytics:</strong> Time spent studying, study streaks, badges earned, points accumulated</li>
              <li><strong>Activity Logs:</strong> Login times, feature usage, page views</li>
              <li><strong>Device Information:</strong> Browser type, IP address, operating system, device identifiers</li>
            </ul>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Cookies and Tracking Technologies</h3>
            <p className="text-slate-600 mb-6">
              We use cookies, web beacons, and similar technologies to enhance user experience, analyze usage patterns, and personalize content. You can control cookies through your browser settings, but disabling them may limit Service functionality.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">2. How We Use Your Information</h2>
            <p className="text-slate-600 mb-4">
              We use collected information to:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Provide the Service:</strong> Create and manage your account, deliver training content, track progress</li>
              <li><strong>Process Payments:</strong> Handle transactions and billing</li>
              <li><strong>Personalize Experience:</strong> Customize content, recommend study paths, adapt difficulty</li>
              <li><strong>Improve the Service:</strong> Analyze usage patterns, identify bugs, develop new features</li>
              <li><strong>Communicate:</strong> Send account notifications, study reminders, promotional emails (you can opt-out)</li>
              <li><strong>Ensure Security:</strong> Detect fraud, prevent abuse, enforce Terms of Service</li>
              <li><strong>Legal Compliance:</strong> Meet legal obligations and respond to lawful requests</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">3. How We Share Your Information</h2>
            <p className="text-slate-600 mb-4">
              We do not sell your personal information. We may share information with:
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Service Providers</h3>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Stripe:</strong> Payment processing (subject to Stripe's Privacy Policy)</li>
              <li><strong>Cloud Hosting:</strong> Data storage and infrastructure providers</li>
              <li><strong>Analytics Services:</strong> Usage analytics and performance monitoring</li>
            </ul>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Legal Requirements</h3>
            <p className="text-slate-600 mb-6">
              We may disclose information if required by law, court order, or government request, or to protect our rights, property, or safety.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">Business Transfers</h3>
            <p className="text-slate-600 mb-6">
              If we are involved in a merger, acquisition, or sale of assets, your information may be transferred. We will notify you of any change in ownership or use of your information.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">4. Data Security</h2>
            <p className="text-slate-600 mb-4">
              We implement reasonable security measures to protect your information:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Encryption of data in transit (HTTPS/TLS)</li>
              <li>Secure password hashing</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication</li>
              <li>Secure payment processing through PCI-compliant providers</li>
            </ul>
            <p className="text-slate-600 mb-6">
              However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">5. Data Retention</h2>
            <p className="text-slate-600 mb-6">
              We retain your information for as long as your account is active or as needed to provide the Service. You may request account deletion at any time by contacting support@foodmanagerpro.com. Upon deletion, we will remove your personal information within 30 days, except where retention is required by law or for legitimate business purposes (e.g., fraud prevention, financial records).
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">6. Your Rights and Choices</h2>
            <p className="text-slate-600 mb-4">
              You have the following rights regarding your information:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Update inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data</li>
              <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails (account emails may still be sent)</li>
              <li><strong>Data Portability:</strong> Request your data in a machine-readable format</li>
              <li><strong>Cookie Control:</strong> Manage cookies through browser settings</li>
            </ul>
            <p className="text-slate-600 mb-6">
              To exercise these rights, contact us at support@foodmanagerpro.com. We will respond within 30 days.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">7. Children's Privacy</h2>
            <p className="text-slate-600 mb-6">
              Our Service is not intended for users under 18 years of age. We do not knowingly collect personal information from children under 18. If you are a parent or guardian and believe your child has provided us with information, contact us immediately, and we will delete it.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">8. Third-Party Links</h2>
            <p className="text-slate-600 mb-6">
              Our Service may contain links to third-party websites. We are not responsible for the privacy practices of these sites. We encourage you to review their privacy policies before providing any information.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">9. International Users</h2>
            <p className="text-slate-600 mb-6">
              If you are accessing our Service from outside the United States, your information may be transferred to, stored, and processed in the United States. By using the Service, you consent to this transfer and processing.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">10. California Privacy Rights</h2>
            <p className="text-slate-600 mb-4">
              California residents have additional rights under the California Consumer Privacy Act (CCPA):
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
              <li>Right to know what personal information is collected, used, and shared</li>
              <li>Right to delete personal information</li>
              <li>Right to opt-out of the sale of personal information (we do not sell data)</li>
              <li>Right to non-discrimination for exercising CCPA rights</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">11. Changes to Privacy Policy</h2>
            <p className="text-slate-600 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy and updating the "Last updated" date. Your continued use of the Service after changes constitutes acceptance of the updated policy.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mb-4 mt-8">12. Contact Us</h2>
            <p className="text-slate-600 mb-4">
              For questions, concerns, or requests regarding this Privacy Policy or your personal information, contact us at:
            </p>
            <div className="bg-slate-50 border-2 border-slate-300 p-4 mb-6">
              <p className="text-slate-700 font-bold mb-2">Speak Life Learning Academy</p>
              <p className="text-slate-600">Email: support@foodmanagerpro.com</p>
              <p className="text-slate-600">Privacy Requests: privacy@foodmanagerpro.com</p>
            </div>

            <div className="bg-green-50 border-4 border-green-600 p-6 mt-8">
              <p className="text-sm text-slate-700">
                <strong className="text-green-900">Your privacy is important to us.</strong> We are committed to protecting your personal information and using it responsibly to improve your learning experience.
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