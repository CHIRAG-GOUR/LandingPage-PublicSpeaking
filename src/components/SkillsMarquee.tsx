import React from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';
import { Camera, FileText, Layout, Code, Monitor, Settings, Music, Scissors, Laptop } from 'lucide-react';

const skillsRow1 = [
  { icon: Camera, label: "Photography & Video Editing" },
  { icon: Layout, label: "Digital Marketing & Social Media" },
  { icon: FileText, label: "Content Writing & Copywriting" },
  { icon: Monitor, label: "Graphic Design & UI/UX" },
  { icon: Code, label: "Web & Software Development" },
];

const skillsRow2 = [
  { icon: Settings, label: "Accounting & Finance" },
  { icon: Laptop, label: "Interior Design" },
  { icon: Music, label: "Music Production" },
  { icon: Scissors, label: "Stage Performing" },
  { icon: FileText, label: "Business Operations" },
];

const Row = ({ skills, direction }: { skills: typeof skillsRow1, direction: 1 | -1 }) => {
  return (
    <div className="flex overflow-hidden relative group">
      <motion.div 
        animate={{ 
          x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"]
        }}
        transition={{ 
          duration: 30, 
          ease: "linear", 
          repeat: Infinity 
        }}
        className="flex gap-16 md:gap-24 w-max px-8"
      >
        {[...skills, ...skills, ...skills, ...skills].map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={index} className="flex flex-col items-center justify-center gap-4 w-40">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                <Icon className="w-8 h-8 text-brand-sea" />
              </div>
              <p className="text-sm font-semibold text-slate-600 text-center leading-tight">
                {skill.label}
              </p>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

const SkillsMarquee = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading text-slate-900 mb-6">
          Your Skill. <span className="text-brand-sea border-b-4 border-brand-gold pb-2 inline-block">Your Freelance Career.</span>
        </h2>
        <p className="text-xl text-slate-600 font-medium">
          If you have a skill, freelancing has a market for it.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex flex-col gap-12 pt-8">
          <Row skills={skillsRow1} direction={1} />
          <Row skills={skillsRow2} direction={-1} />
        </div>
      </div>
    </section>
  );
};

export default SkillsMarquee;
