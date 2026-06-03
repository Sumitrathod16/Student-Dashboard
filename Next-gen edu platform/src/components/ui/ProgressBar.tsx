"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  delay?: number;
}

export function ProgressBar({ progress, delay = 0 }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Course progress ${clamped}%`}
    >
      <motion.div
        className="h-full w-full origin-left rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: clamped / 100 }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 18,
          delay: delay + 0.3,
        }}
      />
    </div>
  );
}
