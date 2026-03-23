import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, Mic, Building, CheckCircle2 } from 'lucide-react';

const audiences = [
  {
    id: 'students',
    icon: GraduationCap,
    title: 'Students & Grads',
    desc: 'Nail your interviews, present project defense with confidence, and stand out in group discussions.',
    benefits: ['Interview Preparation', 'Viva & Project Defense', 'Confidence Building'],
    image: '/audience1.png'
  },
  {
    id: 'professionals',
    icon: Briefcase,
    title: 'Working Professionals',
    desc: 'Command the room in meetings, pitch ideas effectively, and fast-track your promotion.',
    benefits: ['Meeting Leadership', 'Client Presentations', 'Salary Negotiation'],
    image: '/audience2.png'
  },
  {
    id: 'founders',
    icon: Building,
    title: 'Founders & Leaders',
    desc: 'Rally your team, pitch to investors with conviction, and build a compelling personal brand.',
    benefits: ['Investor Pitching', 'Team Motivation', 'Media Interactions'],
    image: '/audience3.png'
  },
  {
    id: 'creators',
    icon: Mic,
    title: 'Creators & Coaches',
    desc: 'Engage your audience through a screen, speak clearly on camera, and build authority.',
    benefits: ['On-Camera Presence', 'Audience Engagement', 'Storytelling'],
    image: '/audience4.png'
  }
];

const Audience = () => {
  const [activeTab, setActiveTab] = useState(audiences[0].id);

  return (
    <section id="audience" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-sea/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-heading tracking-tight"
          >
            Who is this <span className="text-brand-sea">course for?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg"
          >
            Communication isn't a soft skill, it's a core survival skill. See how mastering your voice translates to your field.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {audiences.map((aud) => {
              const Icon = aud.icon;
              const isActive = activeTab === aud.id;
              
              return (
                <button
                  key={aud.id}
                  onClick={() => setActiveTab(aud.id)}
                  className={`flex items-center gap-4 p-5 rounded-2xl text-left transition-all duration-300 ${
                    isActive 
                      ? 'bg-slate-900 shadow-xl shadow-slate-900/10 scale-[1.02]' 
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-3 rounded-xl transition-colors ${
                    isActive ? 'bg-slate-800' : 'bg-slate-100'
                  }`}>
                    <Icon className={`w-6 h-6 ${isActive ? 'text-brand-gold' : 'text-slate-600'}`} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg mb-1 ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {aud.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Content Panel */}
          <div className="lg:col-span-7 bg-slate-50 rounded-[2rem] p-8 md:p-12 border border-slate-100 shadow-inner min-h-[500px] md:min-h-[600px] flex flex-col justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              {audiences.map((aud) => 
                activeTab === aud.id && (
                  <motion.div
                    key={aud.id}
                    initial={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex flex-col justify-center w-full h-full"
                  >
                    <div className="inline-flex items-center gap-3 mb-6 bg-white px-4 py-2 rounded-full shadow-sm w-max border border-slate-100">
                       <aud.icon className="w-5 h-5 text-brand-sea" />
                       <span className="font-bold text-slate-800 tracking-wide">{aud.title}</span>
                    </div>
                    
                    <div className="relative w-full h-56 md:h-72 mb-8 rounded-2xl overflow-hidden border border-slate-200 mt-2 shadow-sm drop-shadow-sm">
                      <img src={aud.image} alt={aud.title} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <p className="text-2xl text-slate-700 font-medium leading-relaxed mb-10">
                      {aud.desc}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                      {aud.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                          <CheckCircle2 className="w-5 h-5 text-brand-sea shrink-0 mt-0.5" />
                          <span className="text-slate-700 font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;

