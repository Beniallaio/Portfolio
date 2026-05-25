"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoaderProps {
  progress: number;
  onFadeComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ progress, onFadeComplete }) => {
  const [displayProgress, setDisplayProgress] = useState(0);

  // Smooth the progress ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev < progress) {
          return Math.min(prev + 2, progress); // step by 2 for smooth tick but responsive
        }
        return prev;
      });
    }, 15);
    return () => clearInterval(timer);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={onFadeComplete}
      className="fixed inset-0 z-50 bg-[#080808] flex flex-col items-center justify-center select-none"
    >
      <div className="flex flex-col items-center max-w-md w-full px-6">
        {/* Title */}
        <div className="relative overflow-hidden mb-8 py-2">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl md:text-5xl font-light text-text-warm tracking-wider text-center"
          >
            Laio Benial J
          </motion.h1>
        </div>

        {/* Progress Bar Container */}
        <div className="w-48 md:w-64 h-[2px] bg-white/10 relative overflow-hidden rounded">
          {/* Progress Bar Thumb */}
          <motion.div
            className="absolute top-0 left-0 h-full bg-accent-amber"
            style={{ width: `${displayProgress}%` }}
            transition={{ ease: "easeOut", duration: 0.05 }}
          />
        </div>
      </div>

      {/* Percentage Count */}
      <div className="absolute bottom-12 right-12 font-mono text-xs text-accent-amber tracking-[0.2em] opacity-80">
        {String(displayProgress).padStart(3, "0")}%
      </div>

      {/* Subtle indicator message */}
      <div className="absolute bottom-12 left-12 font-mono text-[9px] text-text-muted tracking-[0.15em] uppercase">
        Initializing report sequence
      </div>
    </motion.div>
  );
};

export default Loader;
