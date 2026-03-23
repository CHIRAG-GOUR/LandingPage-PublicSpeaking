import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './animations/MagneticButton';

const FloatingCTA = () => {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100]"
    >
      <div className="relative">
         {/* Pointing Icon indicating click */}
         <motion.div
           animate={{ 
             x: [0, 8, 0],
             y: [0, 8, 0],
             scale: [1, 1.05, 1]
           }}
           transition={{ 
             repeat: Infinity,
             duration: 1.5,
             ease: "easeInOut"
           }}
           className="absolute -top-12 -left-10 z-10 drop-shadow-md pointer-events-none"
         >
           <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
             {/* Arrow pointing bottom right */}
             <path 
               d="M24 24L44 34L33 36L28 48L24 24Z" 
               fill="#FDE68A" 
               stroke="#D97706" 
               strokeWidth="3" 
               strokeLinecap="round" 
               strokeLinejoin="round"
             />
             {/* Click burst lines */}
             <line x1="18" y1="18" x2="10" y2="10" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
             <line x1="24" y1="16" x2="20" y2="6" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
             <line x1="16" y1="24" x2="6" y2="20" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
           </svg>
         </motion.div>

        <MagneticButton>
          <button className="bg-brand-sea hover:bg-brand-sea/90 text-white font-black text-lg px-8 py-4 rounded-full shadow-2xl border-4 border-white/20 transition-all">
            Enroll Now
          </button>
        </MagneticButton>
      </div>
    </motion.div>
  );
};

export default FloatingCTA;
