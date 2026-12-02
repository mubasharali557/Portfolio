"use client";
import { useState, useId } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

/**
 * Compact floating circular scroll progress gauge.
 * Anchored cleanly in the bottom-right margin on mobile so it never obscures text,
 * and centered vertically on the right edge on tablet/desktop viewports.
 */
export default function ScrollProgressIndicator() {
  const [percent, setPercent] = useState(0);
  const gradientId = useId();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const next = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setPercent((prev) => (prev === next ? prev : next));
  });

  return (
    <motion.aside
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Page scroll progress: ${percent}%`}
      className="pointer-events-none fixed bottom-3.5 right-3.5 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-4 lg:right-5 z-40"
    >
      <motion.div
        animate={{ scale: percent === 100 ? [1, 1.08, 1] : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative grid h-11 w-11 md:h-12 md:w-12 lg:h-14 lg:w-14 place-items-center rounded-full border border-white/[0.14] bg-[#060a14]/85 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
      >
        {/* Ultra-slow rotating micro orbital ring */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="hidden sm:block absolute -inset-1 rounded-full border border-dashed border-cyan-400/20"
        />

        {/* Soft outer cyan aura when actively scrolling */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-cyan-400/15 blur-md transition-opacity duration-300"
          style={{ opacity: percent > 0 ? 0.85 : 0.25 }}
        />

        <svg
          viewBox="0 0 56 56"
          className="relative h-full w-full -rotate-90 p-0.5"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* Subtle background ring track */}
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="3"
          />

          {/* Smooth animated progress arc */}
          <motion.circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              pathLength: smoothProgress,
              opacity: percent > 0 ? 1 : 0,
              filter: "drop-shadow(0 0 6px rgba(34, 211, 238, 0.55))",
            }}
          />
        </svg>

        {/* Center percentage label */}
        <span className="absolute font-mono text-[10px] lg:text-[11px] font-semibold tabular-nums tracking-tight text-slate-100">
          {percent}
          <span className="text-cyan-300">%</span>
        </span>
      </motion.div>
    </motion.aside>
  );
}
