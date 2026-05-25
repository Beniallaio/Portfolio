"use client";

import React from "react";
import { motion } from "framer-motion";
import { NanobannaButton } from "./ui/Nanobanna";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-28 md:py-36 px-6 md:px-12 max-w-5xl mx-auto text-center border-t border-white/5 relative z-30 bg-bg-dark">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        <span className="font-mono text-[9px] tracking-[0.25em] text-accent-teal uppercase mb-2 block">
          Get in Touch
        </span>

        <h2 className="font-display text-4xl md:text-6xl font-light text-text-warm tracking-wide leading-tight max-w-3xl mx-auto">
          {"Let's build something"} <br />
          <span className="italic text-accent-amber font-normal text-shadow-glow">data-driven.</span>
        </h2>

        <p className="font-body text-sm md:text-base text-text-warm/75 max-w-xl mx-auto leading-relaxed">
          {"Whether it's a BI dashboard, a reporting pipeline, or a data collaboration — I'd love to hear from you."}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <NanobannaButton href="mailto:laiobenial31@gmail.com" variant="filled">
            laiobenial31@gmail.com
          </NanobannaButton>
          <NanobannaButton href="https://www.linkedin.com/in/laio-benial/" variant="bordered">
            LinkedIn ↗
          </NanobannaButton>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
