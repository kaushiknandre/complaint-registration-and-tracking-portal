import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  { q: 'How do I register a complaint?', a: 'Create an account, log in, and click "New Complaint" from your dashboard. Fill in the required details including title, category, description, and priority. You can also attach supporting documents or images.' },
  { q: 'How can I track my complaint?', a: 'You can track your complaint using the unique Complaint ID (e.g., CMP-2026-00001) on the Track page. You can also view all your complaints from your dashboard after logging in.' },
  { q: 'What complaint categories are available?', a: 'We support Infrastructure, Water Supply, Electricity, Roads, Sanitation, Public Safety, Noise Complaint, Environmental, Government Services, and Other.' },
  { q: 'How long does it take to resolve a complaint?', a: 'Resolution time depends on the nature and priority of the complaint. High-priority complaints are typically addressed within 24-48 hours. You will receive email notifications at every status change.' },
  { q: 'Can I upload evidence with my complaint?', a: 'Yes! You can upload images (JPEG, PNG, GIF) and documents (PDF, DOC, DOCX) up to 5MB in size as supporting evidence for your complaint.' },
  { q: 'What are the different complaint statuses?', a: 'Complaints go through these stages: Pending → Under Review → In Progress → Resolved. A complaint may also be marked as Rejected if found invalid.' },
  { q: 'Will I receive updates about my complaint?', a: 'Yes, you will receive email notifications whenever your complaint status changes. You can also check real-time updates on your dashboard.' },
  { q: 'How do I reset my password?', a: 'Click "Forgot Password" on the login page and enter your registered email. You will receive a password reset link via email.' },
  { q: 'Is my data secure?', a: 'Absolutely. We use JWT token authentication, bcrypt password hashing, rate limiting, and other industry-standard security measures to protect your data.' },
  { q: 'Can I give feedback after resolution?', a: 'Yes! Once your complaint is marked as Resolved, you can provide a rating and feedback comment from the complaint details page.' },
];

export default function FAQ() {
  const { darkMode } = useTheme();
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            Help Center
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Find answers to common questions about our platform.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl overflow-hidden ${
                darkMode ? 'glass' : 'glass-light shadow-md'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  } ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className={`px-5 pb-5 text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
