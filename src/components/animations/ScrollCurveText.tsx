import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollCurveTextProps {
  text: string;
}

const ScrollCurveText: React.FC<ScrollCurveTextProps> = ({ text }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const startOffset = useTransform(scrollYProgress, [0, 1], ["-50%", "100%"]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden flex justify-center items-center py-24 md:py-32 relative bg-slate-50 pt-10">
      <svg viewBox="0 0 1200 200" className="w-[120vw] min-w-[1200px] max-w-none h-auto drop-shadow-md -translate-x-[10vw]">
        <path
          id="curvepath"
          fill="none"
          stroke="none"
          d="M -200,180 Q 600,-20 1400,180"
        />
        <text className="text-4xl md:text-5xl lg:text-6xl font-heading font-black" fill="#1e293b">
          <motion.textPath
            href="#curvepath"
            startOffset={startOffset}
            className="uppercase tracking-widest"
          >
            {text} • {text} • {text} • {text} • {text}
          </motion.textPath>
        </text>
      </svg>
    </div>
  );
};

export default ScrollCurveText;
