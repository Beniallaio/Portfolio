"use client";

import React from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "filled" | "bordered";
  href?: string;
  className?: string;
}

export const NanobannaButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "filled",
  href,
  className = "",
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-mono text-[11px] font-medium tracking-widest uppercase transition-all duration-300 rounded px-6 py-3 cursor-pointer select-none focus:outline-none";

  const variants = {
    filled:
      "bg-accent-amber border border-accent-amber text-bg-dark hover:bg-opacity-90 hover:shadow-[0_0_15px_rgba(200,169,110,0.4)]",
    bordered:
      "border border-white/15 text-text-warm hover:border-accent-amber hover:text-accent-amber hover:shadow-[0_0_15px_rgba(200,169,110,0.15)]",
  };

  const buttonContent = (
    <motion.span
      className="flex items-center gap-2"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} ${variants[variant]} ${className}`}>
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {buttonContent}
    </button>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: "outcome" | "tech" | "expertise" | "basic";
  className?: string;
}

export const NanobannaBadge: React.FC<BadgeProps> = ({
  children,
  variant = "basic",
  className = "",
}) => {
  const baseClasses =
    "inline-flex items-center font-mono text-[10px] tracking-wider rounded-full px-2.5 py-0.5 select-none";

  const variants = {
    outcome:
      "bg-accent-amber/10 border border-accent-amber/30 text-accent-amber hover:bg-accent-amber/20 transition-all",
    tech: "bg-white/[0.01] border border-white/10 text-accent-teal hover:border-accent-teal/40 transition-all",
    expertise:
      "bg-accent-amber/8 border border-accent-amber/30 text-accent-amber hover:bg-accent-amber/12 transition-all",
    basic:
      "bg-white/[0.02] border border-white/10 text-text-warm/80 hover:border-accent-teal/30 transition-all",
  };

  return (
    <span className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
