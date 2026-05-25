"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NanobannaBadge } from "./ui/Nanobanna";

interface WorkItem {
  num: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

const works: WorkItem[] = [
  {
    num: "01 // REPORT",
    badge: "Insights under strict deadlines",
    title: "Real-Time Crisis Monitoring & Competitive Intelligence",
    description:
      "Performed real-time data analysis on client and competitor activities during crisis situations. Aggregated structured and unstructured data from multiple sources, identifying anomalies and risk signals to support immediate business decisions.",
    tags: ["SQL", "Advanced Excel", "Data Analytics"],
  },
  {
    num: "02 // DASHBOARD",
    badge: "Recurring reports automated",
    title: "KPI Dashboard & Reporting Automation",
    description:
      "Designed and maintained Power BI dashboards to track business and media performance metrics. Automated recurring reports using Advanced Excel (Pivot Tables, XLOOKUP) and standardized formats for consistent stakeholder communication.",
    tags: ["Power BI", "Excel", "Automation"],
  },
  {
    num: "03 // PIPELINE",
    badge: "Manual effort significantly reduced",
    title: "Data Processing & Structured Reporting Pipeline",
    description:
      "Extracted and transformed large datasets using SQL joins and aggregations. Converted unstructured data into structured formats — handling cleaning, validation, and preparation end-to-end.",
    tags: ["SQL", "Python (Pandas)", "JSON Parsing"],
  },
];

export default function SelectedWork() {
  return (
    <section id="work" className="relative w-full bg-[#080808] py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-accent-amber uppercase mb-3 block">
            Selected Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Selected Work
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl">
            Designing operational insights through data, database scripts, and automated dashboards.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {works.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * index, ease: "easeOut" }}
              className="group relative flex flex-col justify-between p-8 md:p-10 h-full rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden hover:bg-white/[0.04] transition-colors duration-500 min-h-[380px]"
            >
              {/* Hover gradient background - using brand accent colors */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-amber/10 via-transparent to-accent-teal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-[9px] text-text-muted tracking-wider">
                    {work.num}
                  </span>
                  <NanobannaBadge variant="outcome">
                    {work.badge}
                  </NanobannaBadge>
                </div>

                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-medium text-white group-hover:text-accent-amber transition-colors duration-300">
                    {work.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 group-hover:-translate-x-2 shrink-0 ml-2">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-8">{work.description}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {work.tags.map((tag) => (
                  <NanobannaBadge key={tag} variant="tech">
                    {tag}
                  </NanobannaBadge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
