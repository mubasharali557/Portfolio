"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { skills } from "@/data/portfolioData";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const skillVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: (i % 3) * 0.07,
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}%
    </span>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-20 md:py-28 bg-[#050812]/80 border-t border-white/[0.06] overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.5, 0.9, 0.5], x: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-48 sm:w-[460px] sm:h-[320px] bg-indigo-600/[0.08] blur-[95px] sm:blur-[140px] rounded-full"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          index="04"
          eyebrow="What I Know"
          title="My"
          highlight="Skills"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={skillVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                custom={i}
                whileHover={{ y: -5, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
              >
                <SpotlightCard className="p-4 sm:p-6">
                  <div className="flex items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
                    {/* Crisp SVG tech icon inside glowing glass badge */}
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.12 }}
                      transition={{ type: "spring", stiffness: 340, damping: 18 }}
                      className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-xl sm:text-2xl"
                      style={{
                        color: skill.color,
                        boxShadow: `0 0 24px -8px ${skill.color}66`,
                      }}
                    >
                      <Icon />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base sm:text-lg font-bold text-white truncate">
                        {skill.name}
                      </h3>
                    </div>

                    <span className="font-mono text-xs font-semibold text-cyan-300 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1">
                      <AnimatedCounter value={skill.level} />
                    </span>
                  </div>

                  {/* Animated Progress Track */}
                  <div className="relative h-2.5 w-full rounded-full bg-white/[0.06] border border-white/[0.06] overflow-hidden p-[1px]">
                    <motion.div
                      className="bar-glint relative h-full rounded-full overflow-hidden"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
                        boxShadow: `0 0 14px ${skill.color}88`,
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 1,
                        delay: 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white/90 shadow-[0_0_8px_#fff]" />
                    </motion.div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
