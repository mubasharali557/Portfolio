"use client";
import { useRef } from "react";

/**
 * Lightweight card container with a CSS-variable cursor spotlight for desktop hover.
 * Uses translucent specular surface without costly per-card backdrop-blur GPU passes.
 */
export default function SpotlightCard({
  children,
  className = "",
  glowColor = "rgba(34, 211, 238, 0.14)",
  style,
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{ "--spotlight-color": glowColor, ...style }}
      className={`group/spot relative overflow-hidden rounded-2xl border border-white/[0.08] glass-surface transition-colors duration-300 hover:border-cyan-400/35 ${className}`}
    >
      {/* Cursor-following radial light wash (desktop hover only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--spotlight-color), transparent 70%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
