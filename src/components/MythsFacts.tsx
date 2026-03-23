import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mic, Star } from 'lucide-react';

const mythsAndFacts = [
  {
    id: 1,
    icon: Mic,
    myth: "I need to sound like a professional anchor to be taken seriously",
    fact: "Authenticity beats polish. The most persuasive leaders speak conversationally, using their natural voice.",
    color: "from-brand-sea to-blue-500",
    shadow: "shadow-brand-sea/20",
    gif: "/2.gif"
  },
  {
    id: 2,
    icon: Sparkles,
    myth: "Public speaking is a talent you're born with – you either have it or you don't",
    fact: "Speaking is a learned skill, like driving a car. Every 'natural' speaker you admire has a system they follow.",
    color: "from-brand-gold to-yellow-500",
    shadow: "shadow-brand-gold/20",
    gif: "/9.gif"
  },
  {
    id: 3,
    icon: Star,
    myth: "I should memorize my presentation word-for-word so I don't mess up",
    fact: "Memorization leads to robotic delivery and panic if you forget a word. The secret is internalizing the structure, not the script.",
    color: "from-brand-sea to-teal-500",
    shadow: "shadow-teal-500/20",
    gif: "/3.gif"
  }
];

const BlobCard = ({ card }: { card: typeof mythsAndFacts[0] }) => {
  return (
    <motion.div
      className="relative w-full aspect-square bg-white shadow-lg flex flex-col items-center justify-start overflow-hidden group border-[3px] border-slate-100"
      initial={{ borderRadius: "2rem" }}
      whileHover={{ 
         scale: 1.05, 
         borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
         transition: { duration: 0.5, ease: "easeInOut" }
      }}
      style={{ overflow: 'hidden' }}
    >
      {/* Background Gradient overlay that shows on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 z-0`} />

      <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center relative w-full h-full z-10 pointer-events-none">
        
        {/* Default State: GIF and Myth */}
        <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-500 group-hover:opacity-0 group-hover:scale-95 group-hover:-translate-y-8">
          <div className="w-32 h-32 md:w-40 md:h-40 mb-6 rounded-2xl overflow-hidden shadow-sm">
             <img src={card.gif} alt="Myth" className="w-full h-full object-cover scale-125" />
          </div>
          <div className="inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4">
            The Myth
          </div>
          <p className="text-slate-800 font-bold text-base md:text-lg leading-snug px-2">
            "{card.myth}"
          </p>
        </div>

        {/* Hover State: Fact */}
        <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-500 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0">
          <div className={`w-14 h-14 md:w-16 md:h-16 mb-6 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg text-white`}>
            <card.icon className="w-7 h-7 md:w-8 md:h-8" />
          </div>
          <div className="inline-block px-4 py-1.5 bg-white border border-slate-200 text-brand-sea rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest mb-4 shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-sea/5" />
            <span className="relative z-10">The Reality</span>
          </div>
          <p className="text-slate-800 font-bold text-base md:text-lg leading-relaxed px-2">
            {card.fact}
          </p>
        </div>
        
      </div>
    </motion.div>
  );
};

const MythsFacts = () => {
  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blob Backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.1, 1, 0.9, 1],
            borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%", "30% 70% 70% 30% / 30% 30% 70% 70%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-brand-sea/10 blur-3xl mix-blend-multiply"
        />
        <motion.div
          animate={{ 
            rotate: [360, 270, 180, 90, 0],
            scale: [1, 0.9, 1.1, 1],
            borderRadius: ["50% 50% 20% 80% / 25% 80% 20% 75%", "30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-brand-gold/10 blur-3xl mix-blend-multiply"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-4"
          >
            Breaking the Illusion
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-6 text-slate-900"
          >
            What's holding you <span className="text-brand-sea line-through decoration-brand-gold decoration-4">back</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 leading-relaxed font-medium"
          >
            Let's debunk the lies keeping you from speaking with impact.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {mythsAndFacts.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15 }}
              className="w-full flex"
            >
              <BlobCard card={card} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MythsFacts;
