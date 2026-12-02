"use client";
import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  align = "center",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-14 md:mb-16 ${isCenter ? "text-center" : "text-left"}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3.5 sm:px-4 py-1.5 backdrop-blur-md mb-3.5 sm:mb-4 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        {index && (
          <span className="font-mono text-[11px] sm:text-xs font-semibold text-cyan-300/90">
            {index}
          </span>
        )}
        {index && <span className="h-3 w-px bg-cyan-400/30" />}
        <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase text-cyan-300">
          {eyebrow}
        </span>
      </motion.div>

      <h2 className="font-display text-[1.85rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
        {title}{" "}
        <span className="animate-gradient-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3.5 sm:mt-4 h-px w-24 sm:w-28 origin-center bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent ${
          isCenter ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
