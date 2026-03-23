import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "I have terrible stage fright. Will this really help?",
    a: "Absolutely. We don't just tell you to 'calm down.' We give you somatic exercises to regulate your nervous system, and structural frameworks so you always know exactly what to say next."
  },
  {
    q: "How much time do I need to commit?",
    a: "The core video modules take about 4 hours to complete. However, we recommend spending 15-20 minutes a day on the practical exercises for at least 3 weeks to build muscle memory."
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes. If you complete the modules, submit your practice videos, and don't feel significantly more confident within 30 days, we'll refund your entire investment. No questions asked."
  },
  {
    q: "Do I get direct feedback on my speaking?",
    a: "If you enroll in the Premium Mentorship tier, yes. You will submit a final capstone presentation and receive a detailed, timestamped video breakdown from our lead instructors."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-heading tracking-tight"
          >
            Got <span className="text-brand-sea">Questions?</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-brand-sea/30 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-300'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-slate-900 text-lg pr-8">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, type: "spring" }}
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isOpen ? 'bg-brand-sea text-white' : 'bg-slate-100 text-slate-500'}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
