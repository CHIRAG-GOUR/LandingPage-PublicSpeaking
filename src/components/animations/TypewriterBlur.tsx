import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TypewriterBlurProps {
  text: string;
  className?: string;
  delay?: number;
}

const TypewriterBlur: React.FC<TypewriterBlurProps> = ({ text, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {text.split('').map((char, index) => {
        return (
          <motion.span
            key={`${char}-${index}`}
            initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
            animate={isInView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
            transition={{
              duration: 0.4,
              delay: delay + index * 0.05,
              ease: "easeOut"
            }}
            className="inline-block"
            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
};

export default TypewriterBlur;
