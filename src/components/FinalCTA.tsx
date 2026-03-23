import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import MagneticButton from './animations/MagneticButton';

const FinalCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-slate-50">
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-100 rounded-[3rem] p-12 md:p-24 text-center text-slate-900 relative overflow-hidden shadow-2xl"
        >
          {/* Internal graphics */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-sea/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-8 font-heading tracking-tight">
              Ready to <span className="text-brand-sea">take the stage?</span>
            </h2>
            
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Stop letting fear dictate your potential. Join thousands of students who have transformed their communication skills.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <MagneticButton className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-10 py-5 bg-brand-sea hover:bg-brand-sea/80 text-slate-900 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-colors shadow-lg shadow-brand-sea/20">
                  Enroll Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </MagneticButton>
              
              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="w-5 h-5" />
                <span>Next cohort starts in <strong className="text-slate-900">3 days</strong></span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
