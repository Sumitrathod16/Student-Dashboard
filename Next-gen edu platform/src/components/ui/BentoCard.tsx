"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

export function BentoCard({ children, className = "", delay = 0 }: BentoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay }}
      whileHover={{
        scale: 1.02,
        transition: spring,
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#12121a] p-5 shadow-lg will-change-transform ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.12), transparent 40%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-violet-500/30 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="grain-texture pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
