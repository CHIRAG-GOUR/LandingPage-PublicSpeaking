import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "50k+", label: "Active Students" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "25+", label: "Partner Schools" }
];

const SocialProof = () => {
  return (
    <section className="bg-slate-50 py-12 border-y border-slate-200 relative overflow-hidden">
      {/* Subtle modern pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-200/50 via-transparent to-transparent bg-[length:16px_16px] opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-3 gap-6 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white shadow-sm"
            >
              <h3 className="text-3xl md:text-5xl font-black font-heading text-slate-900 tracking-tight mb-2">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base font-bold text-slate-500 uppercase tracking-widest text-center">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
