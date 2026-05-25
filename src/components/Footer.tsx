"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-[#080808] py-8 px-6 md:px-12 relative z-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-wider text-text-muted">
        <div>
          <span>© {new Date().getFullYear()} LAIO BENIAL J</span>
        </div>
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 uppercase">
          <span>BI Developer</span>
          <span className="text-white/10 select-none">•</span>
          <span>Data Analyst</span>
          <span className="text-white/10 select-none">•</span>
          <span>Dashboard Architect</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
