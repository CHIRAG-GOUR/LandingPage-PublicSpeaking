import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const TextMorph = ({ texts, className = '' }: { texts: string[], className?: string }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [texts.length]);

  return (
    <div className={`relative inline-flex items-center justify-center overflow-visible ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 10 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          exit={{ filter: 'blur(10px)', opacity: 0, y: -10 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute whitespace-nowrap text-brand-sea"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
      <span className="invisible whitespace-nowrap">{texts[0]}</span>
    </div>
  );
};

export default TextMorph;
