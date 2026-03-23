import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const modules = [
  {
    title: "1. The Psychology of Confidence",
    duration: "Week 1",
    lessons: [
      "Rewiring the 'Fight or Flight' Response",
      "Somatic Regulation Techniques",
      "Understanding Your Vocal Identity",
      "The Myth of 'Natural' Speakers"
    ]
  },
  {
    title: "2. The Anatomy of a Hook",
    duration: "Week 2",
    lessons: [
      "The 7-Second Rule of Attention",
      "Drafting Magnetic Openers",
      "Storytelling Structures (The Hero's Journey applied)",
      "Using Pauses as Punctuation"
    ]
  },
  {
    title: "3. Projecting Authority",
    duration: "Week 3",
    lessons: [
      "Pitch, Pace, and Power",
      "Eliminating Filler Words ('Um', 'Like', 'Right')",
      "Alpha Body Language & Spatial Command",
      "Eye Contact Frameworks"
    ]
  },
  {
    title: "4. Impromptu Speaking",
    duration: "Week 4",
    lessons: [
      "The PREP Framework for Q&A",
      "Buying Time Without Looking Lost",
      "Handling Hostile Questions",
      "The Pivot: Controlling the Narrative"
    ]
  },
  {
    title: "5. Digital Delivery",
    duration: "Week 5",
    lessons: [
      "Camera Presence vs. Stage Presence",
      "Lighting & Framing for Authority",
      "Engaging a Silent Audience",
      "Final Capstone Project"
    ]
  }
];

const ModuleCard = ({ mod, index }: { mod: typeof modules[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  const isEven = index % 2 === 0;

  return (
    <div className="mb-12 md:mb-24 flex justify-between w-full relative">
      {/* Center dot - left on mobile, centered on desktop */}
      <div className="z-20 flex items-center justify-center bg-brand-sea/20 w-10 h-10 md:w-14 md:h-14 rounded-full absolute left-4 md:left-1/2 transform -translate-x-1/2 border-[3px] md:border-4 border-white shadow-lg top-4 md:top-1/2 md:-translate-y-1/2">
        <div className="w-3 h-3 md:w-5 md:h-5 bg-brand-gold rounded-full shadow-[0_0_12px_rgba(255,215,0,0.8)]" />
      </div>

      {/* Card Container */}
      <motion.div
        ref={cardRef}
        style={{ opacity, y }}
        className={`w-[calc(100%-4rem)] ml-auto ${isEven ? 'md:ml-0 md:mr-auto' : 'md:ml-auto md:mr-0'} md:w-[45%] relative group`}
      >
        {/* The Arrow */}
        <div className={`absolute top-9 md:top-1/2 transform -translate-y-1/2 w-5 h-5 bg-white border-slate-200 rotate-45 z-0 transition-transform duration-300 md:group-hover:-translate-y-[calc(50%+4px)] ${
          isEven
            ? 'left-[-10px] border-b border-l md:left-auto md:right-[-10px] md:border-b-0 md:border-l-0 md:border-t md:border-r'
            : 'left-[-10px] border-b border-l'
        }`}></div>

        {/* The Card */}
        <div className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-md relative z-10 md:group-hover:-translate-y-1 transition-transform duration-300 group-hover:shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sea/5 blur-3xl group-hover:bg-brand-sea/10 transition-all rounded-full z-0" />
          
          <div className="mb-6 relative z-10 flex flex-wrap gap-3 items-start justify-between border-b border-slate-100 pb-5">
            <h3 className="text-xl md:text-2xl font-black font-heading text-slate-900 pr-2 leading-tight flex-1">
              {mod.title}
            </h3>
            <span className="inline-block px-4 py-1.5 bg-brand-gold/10 text-brand-gold rounded-full text-[11px] md:text-xs uppercase tracking-widest font-extrabold whitespace-nowrap border border-brand-gold/20">
              {mod.duration}
            </span>
          </div>

          <div className="space-y-3 relative z-10">
            {mod.lessons.map((lesson, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 md:gap-4 bg-slate-50/50 p-3 md:p-4 rounded-xl border border-slate-100 hover:border-brand-sea/30 hover:bg-slate-50 transition-colors"
              >
                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-brand-sea/10 flex items-center justify-center text-brand-sea font-bold text-xs md:text-sm shrink-0 mt-0.5 shadow-sm border border-brand-sea/20">
                  {idx + 1}
                </div>
                <span className="text-sm md:text-base text-slate-700 font-semibold leading-relaxed">{lesson}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Curriculum = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="curriculum" className="py-24 md:py-32 bg-slate-50 text-slate-900 relative flex flex-col items-center overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-l from-brand-sea/5 to-transparent pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="mb-20 md:mb-32 text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-4"
          >
            The Syllabus
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tight"
          >
            What you will <span className="text-brand-sea">master.</span>
          </motion.h2>
        </div>

        <div className="relative py-10" ref={containerRef}>
          {/* Static Timeline Background */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1.5 md:w-2 bg-slate-200 transform -translate-x-1/2 rounded-full z-0" />
          
          {/* Animated Timeline Fill */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1.5 md:w-2 bg-gradient-to-b from-brand-gold via-brand-sea to-brand-sea transform -translate-x-1/2 rounded-full z-10 shadow-[0_0_15px_rgba(45,190,205,0.4)]"
          />

          <div className="relative z-20">
            {modules.map((mod, index) => (
              <ModuleCard key={index} mod={mod} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Curriculum;
