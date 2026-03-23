import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PlayCircle, Target, Sparkles } from 'lucide-react';
import MagneticButton from './animations/MagneticButton';

const ValueProp = () => {
  return (
    <section className="py-32 bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-brand-sea/20 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-slate-200 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span className="text-sm font-bold tracking-widest uppercase text-slate-600">The Framework</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-[1.1] tracking-tight">
              Stop <span className="text-brand-gold italic">winging it.</span> <br/>
              Start <span className="text-brand-sea">winning them.</span>
            </h2>

            <p className="text-xl text-slate-400 leading-relaxed font-light">
              We deconstruct the invisible rules of charismatic speaking into a repeatable, step-by-step framework you can apply immediately.
            </p>

            <ul className="space-y-6 pt-4">
              {[
                "Neural regulation techniques to hack stage fright.",
                "The 3-part formula for answering hostile questions.",
                "Sculpting your vocal tone to project instant authority."
              ].map((text, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-start gap-4 text-lg text-slate-600"
                >
                  <Target className="w-6 h-6 text-brand-sea shrink-0 mt-1" />
                  <span>{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-sea to-brand-gold rounded-[3rem] blur-2xl opacity-20 transform rotate-6" />
            <div className="relative bg-white border border-slate-200 rounded-[3rem] p-8 md:p-12 shadow-2xl glass-panel">
              <div className="aspect-[4/3] bg-slate-50 rounded-3xl mb-8 relative overflow-hidden flex items-center justify-center border border-slate-200 group group-hover:border-brand-sea/50 transition-colors">
                {/* Fake video placeholder */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <img src="/audience.png" alt="Speaking" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity" />
                
                <MagneticButton className="relative z-10 w-24 h-24 bg-slate-900 backdrop-blur-xl rounded-full flex items-center justify-center border border-slate-300 text-slate-900 group-hover:scale-110 group-hover:bg-brand-sea/20 transition-all duration-500">
                  <PlayCircle className="w-10 h-10 ml-1" />
                </MagneticButton>
              </div>

              <div className="space-y-2">
                <div className="h-2 w-1/3 bg-slate-700 rounded-full" />
                <div className="h-2 w-2/3 bg-slate-700/50 rounded-full" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ValueProp;
