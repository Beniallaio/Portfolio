"use client";

import React from "react";
import { motion } from "framer-motion";
import { NanobannaBadge } from "./ui/Nanobanna";

interface ProjectItem {
  id: string;
  num: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

export const Projects: React.FC = () => {
  const projectList: ProjectItem[] = [
    {
      id: "crisis-monitoring",
      num: "01 // REPORT",
      badge: "Insights under strict deadlines",
      title: "Real-Time Crisis Monitoring & Competitive Intelligence",
      description:
        "Performed real-time data analysis on client and competitor activities during crisis situations. Aggregated structured and unstructured data from multiple sources, identifying anomalies and risk signals to support immediate business decisions.",
      tags: ["SQL", "Advanced Excel", "Data Analytics"],
    },
    {
      id: "kpi-automation",
      num: "02 // DASHBOARD",
      badge: "Recurring reports automated",
      title: "KPI Dashboard & Reporting Automation",
      description:
        "Designed and maintained Power BI dashboards to track business and media performance metrics. Automated recurring reports using Advanced Excel (Pivot Tables, XLOOKUP) and standardized formats for consistent stakeholder communication.",
      tags: ["Power BI", "Excel", "Automation"],
    },
    {
      id: "data-pipeline",
      num: "03 // PIPELINE",
      badge: "Manual effort significantly reduced",
      title: "Data Processing & Structured Reporting Pipeline",
      description:
        "Extracted and transformed large datasets using SQL joins and aggregations. Converted unstructured data into structured formats — handling cleaning, validation, and preparation end-to-end.",
      tags: ["SQL", "Python (Pandas)", "JSON Parsing"],
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 relative z-30 bg-bg-dark">
      {/* Header */}
      <div className="mb-16">
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-amber uppercase mb-3 block">
          Key Projects
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-light text-text-warm tracking-wide">
          Selected Analytics Case Studies
        </h2>
      </div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {projectList.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            className="group relative flex flex-col justify-between glass-card p-8 rounded-lg border-l-2 border-l-transparent hover:border-l-accent-amber border-glow-hover h-full min-h-[380px]"
          >
            {/* Top Content */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-[10px] text-text-muted tracking-wider">
                  {project.num}
                </span>
                <NanobannaBadge variant="outcome">
                  {project.badge}
                </NanobannaBadge>
              </div>

              <h3 className="font-display text-xl md:text-2xl font-light text-text-warm group-hover:text-accent-amber transition-colors duration-300 mb-4 leading-snug">
                {project.title}
              </h3>

              <p className="font-body text-xs md:text-sm text-text-warm/70 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Bottom Tags */}
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/5">
              {project.tags.map((tag) => (
                <NanobannaBadge key={tag} variant="tech">
                  {tag}
                </NanobannaBadge>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
