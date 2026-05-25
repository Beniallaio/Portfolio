"use client";

import React from "react";
import { motion } from "framer-motion";

export const Experience: React.FC = () => {
  const resumeBullets = [
    "Aggregated complex datasets from diverse sources to support real-time research, crisis monitoring, and competitive intelligence operations.",
    "Designed, deployed, and maintained custom Power BI dashboards to track business KPIs and automate reporting cycles.",
    "Wrote and optimized complex SQL queries (joins, aggregations, CTEs) for extracting and cleaning operational database schemas.",
    "Automated recurring reports using Advanced Excel workflows, including Pivot Tables, XLOOKUP, and structured analytical models.",
    "Translated analytical findings and data trends into clear, actionable reporting summaries for stakeholders and client teams.",
  ];

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 relative z-30 bg-bg-dark">
      {/* Title */}
      <div className="mb-16">
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-teal uppercase mb-3 block">
          Career Story
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-light text-text-warm tracking-wide">
          Experience & Credentials
        </h2>
      </div>

      {/* Experience Item */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-20"
      >
        {/* Left Column: Period & Company */}
        <div className="md:col-span-1">
          <p className="font-mono text-xs text-accent-amber tracking-wider mb-2">
            FEB 2025 – PRESENT
          </p>
          <h3 className="font-mono text-[14px] text-text-warm font-medium uppercase tracking-[0.1em] leading-snug">
            CapeStart Software Pvt Ltd
          </h3>
        </div>

        {/* Right Column: Role & Details */}
        <div className="md:col-span-2">
          <h4 className="font-display text-2xl md:text-3xl font-light text-text-warm mb-6">
            Associate Research & Business Analyst
          </h4>
          <ul className="space-y-4">
            {resumeBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-accent-amber font-mono select-none pt-0.5">—</span>
                <p className="font-body text-xs md:text-sm text-text-warm/80 leading-relaxed">
                  {bullet}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Education Subsection */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-16 border-t border-white/5"
      >
        {/* Left Column Label */}
        <div className="md:col-span-1">
          <h3 className="font-mono text-[11px] text-accent-teal uppercase tracking-[0.2em]">
            Academic Foundation
          </h3>
        </div>

        {/* Right Column details */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <span className="font-mono text-[10px] text-text-muted tracking-wider block mb-1">
              2022 – 2024
            </span>
            <h4 className="font-display text-lg text-text-warm mb-1">
              MSc Data Science & Business Analytics
            </h4>
            <p className="font-body text-xs text-text-warm/65">
              Rathinam College of Arts & Science
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] text-text-muted tracking-wider block mb-1">
              2019 – 2022
            </span>
            <h4 className="font-display text-lg text-text-warm mb-1">
              BSc Statistics
            </h4>
            <p className="font-body text-xs text-text-warm/65">
              {"St. Joseph's College"}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
