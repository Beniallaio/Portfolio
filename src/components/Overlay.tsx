"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { NanobannaButton } from "./ui/Nanobanna";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export const Overlay: React.FC<OverlayProps> = ({ scrollYProgress }) => {
  // 1. Hero (0% scroll)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.16], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1, 0.16], [0, 0, -40]);

  // 2. Origin (20% scroll)
  const originOpacity = useTransform(scrollYProgress, [0.1, 0.17, 0.23, 0.3], [0, 1, 1, 0]);
  const originY = useTransform(scrollYProgress, [0.1, 0.17, 0.23, 0.3], [40, 0, 0, -40]);

  // 3. Craft (40% scroll)
  const craftOpacity = useTransform(scrollYProgress, [0.3, 0.37, 0.43, 0.5], [0, 1, 1, 0]);
  const craftY = useTransform(scrollYProgress, [0.3, 0.37, 0.43, 0.5], [40, 0, 0, -40]);

  // 4. Impact (60% scroll)
  const impactOpacity = useTransform(scrollYProgress, [0.5, 0.57, 0.63, 0.7], [0, 1, 1, 0]);
  const impactY = useTransform(scrollYProgress, [0.5, 0.57, 0.63, 0.7], [40, 0, 0, -40]);

  // 5. CTA (80% scroll)
  const ctaOpacity = useTransform(scrollYProgress, [0.7, 0.78, 1.0], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.7, 0.78, 1.0], [40, 0, 0]);

  // We set pointer events dynamically on the CTA overlay so buttons are clickable when visible
  const isCtaActive = useTransform(scrollYProgress, (latest) => (latest > 0.72 ? "auto" : "none"));

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* 1. Hero Section */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none">
          Associate Research & Business Analyst
        </span>
        <h1 className="font-display text-5xl md:text-8xl font-light text-text-warm tracking-wide mb-6">
          Laio Benial J
        </h1>
        <p className="font-body text-sm md:text-base text-text-warm/75 max-w-xl leading-relaxed">
          I turn raw SQL and Power BI into dashboards that make the right decision obvious.
        </p>
      </motion.div>

      {/* 2. Origin Section (Left Aligned) */}
      <motion.div
        style={{ opacity: originOpacity, y: originY }}
        className="sticky top-0 left-0 w-full h-screen flex items-center px-6 md:px-24"
      >
        <div className="max-w-xl">
          <span className="font-mono text-[9px] tracking-[0.25em] text-accent-teal uppercase mb-3 select-none block">
            The work
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-text-warm leading-tight mb-4">
            3 projects. Real data.<br />Measurable outcomes.
          </h2>
          <p className="font-body text-xs md:text-sm text-text-warm/75 leading-relaxed">
            Crisis monitoring, KPI automation, and pipeline reporting — built at CapeStart Software.
          </p>
        </div>
      </motion.div>

      {/* 3. Craft Section (Right Aligned) */}
      <motion.div
        style={{ opacity: craftOpacity, y: craftY }}
        className="sticky top-0 left-0 w-full h-screen flex items-center justify-end px-6 md:px-24"
      >
        <div className="max-w-xl text-left md:text-right">
          <span className="font-mono text-[9px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none block">
            The tools
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-text-warm leading-tight mb-4">
            SQL. Power BI.<br />Advanced Excel.
          </h2>
          <p className="font-body text-xs md:text-sm text-text-warm/75 leading-relaxed">
            Aggregating large-scale datasets, writing optimised queries, and automating what used to take hours.
          </p>
        </div>
      </motion.div>

      {/* 4. Impact Section */}
      <motion.div
        style={{ opacity: impactOpacity, y: impactY }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-teal uppercase mb-3 select-none">
          The result
        </span>
        <h2 className="font-display text-3xl md:text-6xl font-light text-text-warm tracking-wide mb-6">
          Clarity out of chaos.
        </h2>
        <p className="font-body text-sm md:text-base text-text-warm/75 max-w-xl leading-relaxed">
          {"Stakeholders open the report and immediately know what to do next. That's where good BI lives."}
        </p>
      </motion.div>

      {/* 5. CTA Section */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY, pointerEvents: isCtaActive }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none">
          {"What's next"}
        </span>
        <h2 className="font-display text-3xl md:text-6xl font-light text-text-warm tracking-wide mb-8">
          Open to new opportunities.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <NanobannaButton href="mailto:laiobenial31@gmail.com" variant="filled">
            laiobenial31@gmail.com
          </NanobannaButton>
          <NanobannaButton href="https://www.linkedin.com/in/laio-benial/" variant="bordered">
            LinkedIn ↗
          </NanobannaButton>
        </div>
      </motion.div>
    </div>
  );
};

export default Overlay;
