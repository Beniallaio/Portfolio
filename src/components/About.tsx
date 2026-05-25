"use client";

import React from "react";
import { motion } from "framer-motion";
import { NanobannaBadge } from "./ui/Nanobanna";

export const About: React.FC = () => {
  const certifications = [
    "Data Analytics Essentials — Cisco Networking Academy",
    "Introduction to Claude Cowork · Claude 101",
    "SQL for Data Analysis: Advanced SQL Querying Techniques",
    "Prompt Engineering with ChatGPT",
  ];

  const technicalSkills = [
    "SQL (Joins, Aggregations)",
    "Power BI",
    "Advanced Excel",
    "Python (Pandas)",
    "MySQL",
    "JSON Parsing",
    "AWS S3",
    "Data Management",
  ];

  const expertiseAreas = [
    "Business Reporting",
    "KPI Tracking",
    "Client Insights",
    "Stakeholder Communication",
    "Analytical Thinking",
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 relative z-30 bg-bg-dark">
      {/* Title */}
      <div className="mb-16">
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-amber uppercase mb-3 block">
          Behind the Data
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-light text-text-warm tracking-wide">
          About & Skill Matrix
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16"
      >
        {/* Left Column: Bio & Certifications */}
        <div className="md:col-span-7 space-y-12">
          <div className="space-y-6">
            <h3 className="font-mono text-[11px] text-accent-teal uppercase tracking-[0.2em] mb-4">
              Professional Biography
            </h3>
            <p className="font-body text-sm md:text-base text-text-warm/80 leading-relaxed max-w-2xl">
              {"I'm Laio Benial J — a BI Developer who builds dashboards people actually use. My work lives in Power BI and SQL, translating messy operational data into clear, actionable views."}
            </p>
            <p className="font-body text-sm md:text-base text-text-warm/80 leading-relaxed max-w-2xl">
              {"I care about the last mile — the moment a stakeholder opens a report and immediately knows what to do next. That's where good BI lives."}
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <h3 className="font-mono text-[11px] text-accent-amber uppercase tracking-[0.2em]">
              Selected Credentials
            </h3>
            <ul className="space-y-3">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-amber shrink-0" />
                  <span className="font-body text-[13px] text-text-warm/80 leading-snug">
                    {cert}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Skill Groups */}
        <div className="md:col-span-5 space-y-10">
          {/* Tech Skills */}
          <div>
            <h3 className="font-mono text-[11px] text-accent-teal uppercase tracking-[0.2em] mb-6">
              Technical Capabilities
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {technicalSkills.map((skill) => (
                <NanobannaBadge key={skill} variant="basic">
                  {skill}
                </NanobannaBadge>
              ))}
            </div>
          </div>

          {/* Business Expertise */}
          <div>
            <h3 className="font-mono text-[11px] text-accent-amber uppercase tracking-[0.2em] mb-6">
              Domain Expertise
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {expertiseAreas.map((exp) => (
                <NanobannaBadge key={exp} variant="expertise">
                  {exp}
                </NanobannaBadge>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
