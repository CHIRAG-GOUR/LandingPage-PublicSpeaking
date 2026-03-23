import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const PricingCard = ({ title, price, highlighted, features, unavailable }: any) => (
  <motion.div 
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className={`rounded-3xl p-8 flex flex-col relative h-full transition-shadow duration-300 hover:shadow-2xl ${
      highlighted 
        ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' 
        : 'bg-white border border-slate-200 text-slate-800'
    }`}
  >
    {highlighted && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-sea to-brand-gold text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
        Most Popular
      </div>
    )}
    
    <div className="mb-6 mt-2">
      <h3 className="font-heading text-2xl font-bold">{title}</h3>
      <p className={`text-sm mt-1 ${highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
        {highlighted ? 'Accelerate your skill with live feedback' : 'Perfect to get started and learn'}
      </p>
    </div>
    
    <div className="mb-8">
      <span className="text-5xl font-black tracking-tight self-end inline-flex">?{price}</span>
    </div>
    
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-center gap-3 font-medium">
          <Check className={`w-5 h-5 ${highlighted ? 'text-brand-gold' : 'text-slate-900'}`} /> {f}
        </li>
      ))}
      {unavailable && unavailable.map((u: string, i: number) => (
        <li key={i} className={`flex items-center gap-3 font-medium opacity-40`}>
          <X className="w-5 h-5 text-slate-500" /> {u}
        </li>
      ))}
    </ul>
    
    <button className={`w-full font-bold py-4 rounded-xl transition-all active:scale-95 ${
      highlighted 
        ? 'bg-white text-slate-900 hover:bg-slate-100' 
        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
    }`}>
      {highlighted ? 'Enroll in Premium' : 'Get Standard Access'}
    </button>
  </motion.div>
);

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-16">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
          Invest In Your <span className="gradient-text">Voice</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-slate-500 text-lg">
          Clear delivery. Practical results. No fluff.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <PricingCard 
            title="Standard Entry" price="2,499" 
            features={["All 5 core modules", "Downloadable workbooks", "Certificate of completion"]} 
            unavailable={["1-on-1 Mentor Feedback", "Monthly Live Q&A Coaching"]}
          />
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <PricingCard 
            title="Premium Mentorship" price="3,999" highlighted={true}
            features={["All Standard Plan Features", "1-on-1 Capstone Video Review", "12 Monthly Live Q&A Sessions", "Exclusive Private Community"]} 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
