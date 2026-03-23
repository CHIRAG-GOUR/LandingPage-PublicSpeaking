import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Mic } from 'lucide-react';
import TextReveal from './animations/TextReveal';
import MagneticButton from './animations/MagneticButton';
import TextMorph from './animations/TextMorph';
import TypewriterBlur from './animations/TypewriterBlur';

const Hero = () => {

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-slate-50 pt-32 pb-20 md:pt-48">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-brand-gold/10 blur-[80px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] rounded-full bg-brand-sea/10 blur-[80px]"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white glass-panel px-4 py-2 rounded-full text-sm font-semibold text-slate-700 mb-8 border border-slate-200 shadow-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-gold"></span>
            </span>
            New Launch: The Speak Smart Lab
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight text-slate-900 mb-6 drop-shadow-sm leading-[1.3] md:leading-[1.2]"
          >
            <span className="block mb-2 text-slate-800">
              <TypewriterBlur text="Own the room" delay={0.2} />
            </span>
            <span className="block mb-2 text-slate-600">
              <TypewriterBlur text="with our" delay={0.8} />
            </span>
            <span className="block h-[1.3em]">
               <TextMorph 
                 texts={[
                   "Public Speaking Essentials Course .", 
                   "Leadership Presence Masterclass .", 
                   "Stage Confidence Syllabus ."
                 ]} 
                 className="gradient-text bg-gradient-to-r from-brand-sea to-brand-navy"
               />
            </span>
          </motion.h1>

          <div className="max-w-2xl mx-auto mb-12 overflow-hidden mt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
             <TextReveal
                text="Break free from stage fright, structure powerful messages, and master the art of public speaking with hands-on interactive coaching."
                className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-16"
          >
            <MagneticButton className="group bg-slate-900 text-white font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl hover:bg-slate-800 transition-all border border-slate-700">
              <span className="mr-2">Start Your Journey</span>
              <Mic className="w-5 h-5 inline-block group-hover:scale-110 transition-transform" />
            </MagneticButton>

            <button className="group flex items-center gap-3 text-slate-700 font-semibold hover:text-brand-navy transition-colors">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all group-hover:scale-105 border border-slate-200">
                <PlayCircle className="w-6 h-6 text-brand-gold" />
              </div>
              Watch Trailer
            </button>
          </motion.div>

          {/* Fake Customized Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="w-full max-w-4xl mx-auto rounded-[2.5rem] p-3 bg-white shadow-2xl border border-slate-200"
          >
            <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-slate-900 group cursor-pointer group">
              <video src="https://chirag-gour.github.io/Audio_SkilliZee/Animation%20&%20Games/Intro%20crop.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover scale-105" />{/* Fake Player Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
                  <PlayCircle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-brand-gold rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
                <div className="text-white/90 text-sm font-medium">01:24 / 04:15</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

