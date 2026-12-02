"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { FaDownload, FaArrowRight, FaGamepad, FaLaptopCode } from "react-icons/fa";
import { socials } from "@/data/portfolioData";

const HERO_ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "Game Developer",
  "MERN Stack Developer",
];

function useTypewriter(words) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let wordIdx = 0;
    let charIdx = words[0].length;
    let deleting = true;
    let timerId = null;

    const tick = () => {
      const current = words[wordIdx];

      if (deleting) {
        charIdx = Math.max(0, charIdx - 1);
        setText(current.slice(0, charIdx));

        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          timerId = setTimeout(tick, 320);
        } else {
          timerId = setTimeout(tick, 40);
        }
      } else {
        charIdx = Math.min(current.length, charIdx + 1);
        setText(current.slice(0, charIdx));

        if (charIdx === current.length) {
          deleting = true;
          timerId = setTimeout(tick, 1300);
        } else {
          timerId = setTimeout(tick, 65);
        }
      }
    };

    timerId = setTimeout(tick, 1400);
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [words]);

  return text;
}

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

const iconVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.88 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.22 + i * 0.06,
      duration: 0.4,
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  }),
};

export default function HeroSection({ onNavClick, onDownloadCV }) {
  const heroRef = useRef(null);
  const frameRef = useRef(null);
  const typedRole = useTypewriter(HERO_ROLES);

  // Scroll-linked subtle vertical parallax on portrait
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  // Subtle 3D perspective tilt on mouse pointer move over portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 24,
  });

  const handleFrameMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFrameLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Preserved subtle hero image atmosphere (WebP) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: "url('/image/image.webp')" }}
      />

      {/* Architectural grid + soft obsidian radial mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-slate [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)] pointer-events-none"
      />

      {/* Zero-blur radial-gradient aurora spotlights (GPU-friendly) */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 28, -16, 0], y: [0, -20, 14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 left-1/6 h-[380px] w-[380px] sm:h-[620px] sm:w-[620px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,transparent_70%)] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 18, 0], y: [0, 18, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-16 right-1/6 h-[340px] w-[340px] sm:h-[580px] sm:w-[580px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.16)_0%,transparent_70%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Column: Choreographed Staggered Intro */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left"
        >
          {/* Status Greeting Pill */}
          <motion.div
            variants={heroItemVariants}
            className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 sm:px-4 py-1.5 backdrop-blur-md shadow-[0_0_25px_-5px_rgba(34,211,238,0.25)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-xs sm:text-sm font-medium tracking-wide text-cyan-200">
              👋 Hello, it&apos;s me
            </span>
          </motion.div>

          {/* Monumental Display Name */}
          <motion.h1
            variants={heroItemVariants}
            className="font-display text-[2.15rem] sm:text-5xl xl:text-7xl font-bold tracking-tight leading-[1.06]"
          >
            <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Mubashar{" "}
            </span>
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Ali
            </span>
          </motion.h1>

          {/* Zero-dependency Typewriter Role Subtitle */}
          <motion.div
            variants={heroItemVariants}
            className="flex items-center justify-center lg:justify-start"
          >
            <h3 className="inline-flex items-center gap-2 sm:gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 sm:px-4 py-2 text-[15px] sm:text-xl md:text-2xl font-medium text-slate-200 min-h-[2.75rem] sm:min-h-[3rem] max-w-full whitespace-nowrap overflow-hidden">
              <span className="font-mono text-cyan-400 text-sm sm:text-lg shrink-0">
                &gt;_
              </span>
              <span className="truncate">
                I&apos;m a{" "}
                <span className="text-cyan-300 font-semibold">{typedRole}</span>
                <span className="typed-cursor animate-pulse">|</span>
              </span>
            </h3>
          </motion.div>

          {/* Professional Dual-Discipline Introduction */}
          <motion.p
            variants={heroItemVariants}
            className="text-slate-300/90 leading-relaxed text-[15px] sm:text-[17px] max-w-2xl mx-auto lg:mx-0"
          >
            I&apos;m a Software Engineer and Game Developer with a year of
            experience building scalable Full Stack web applications alongside
            interactive 2D, casual, and puzzle games. I enjoy solving
            engineering challenges, writing clean code, and crafting smooth,
            responsive digital experiences.
          </motion.p>

          {/* Dual Discipline Highlight Chips */}
          <motion.div
            variants={heroItemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 max-w-2xl mx-auto lg:mx-0"
          >
            <div className="flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] px-3.5 py-2.5 text-left">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                <FaLaptopCode />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-semibold text-white truncate">
                  Full Stack Engineering
                </p>
                <p className="font-mono text-[11px] text-cyan-200/80 truncate">
                  React · Next.js · Node · MongoDB
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-indigo-400/25 bg-indigo-500/[0.07] px-3.5 py-2.5 text-left">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-500/20 border border-indigo-400/35 text-indigo-300">
                <FaGamepad />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-semibold text-white truncate">
                  Game Development
                </p>
                <p className="font-mono text-[11px] text-indigo-200/85 truncate">
                  PixiJS · Phaser · Unity · WebGL
                </p>
              </div>
            </div>
          </motion.div>

          {/* Glass Social Dock */}
          <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
            {socials.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  variants={iconVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  whileHover={{ y: -5, scale: 1.1, rotate: -3 }}
                  whileTap={{ scale: 0.94 }}
                  className="group relative grid h-11 w-11 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-lg transition-all duration-300 hover:border-cyan-400/45 hover:bg-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                  style={{ color: item.color }}
                >
                  <Icon className="transition-transform duration-300 group-hover:scale-110" />
                </motion.a>
              );
            })}
          </div>

          {/* Primary & Secondary VIP CTA Buttons */}
          <motion.div
            variants={heroItemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
          >
            <motion.a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavClick("#about");
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-sheen group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(34,211,238,0.55)] hover:shadow-[0_16px_40px_-6px_rgba(34,211,238,0.75)] transition-shadow border border-white/15"
            >
              More About Me
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              onClick={onDownloadCV}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.14] bg-white/[0.04] px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:bg-white/[0.09] hover:border-cyan-400/45 transition-all"
            >
              <FaDownload className="text-cyan-300 text-sm transition-transform duration-300 group-hover:translate-y-0.5" />
              Download CV
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Column: Levitating 3D Architectural Glass Portrait Showcase */}
        <motion.div
          style={{ y: portraitParallaxY }}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center mt-2 lg:mt-0"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              ref={frameRef}
              onPointerMove={handleFrameMove}
              onPointerLeave={handleFrameLeave}
              style={{ perspective: 1000 }}
              className="relative"
            >
              {/* Zero-blur radial outer halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22)_0%,rgba(99,102,241,0.14)_45%,transparent_72%)] pointer-events-none"
              />

              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative w-[min(84vw,300px)] aspect-[4/4.4] sm:aspect-auto sm:w-80 sm:h-[360px] lg:w-[390px] lg:h-[430px] rounded-[1.75rem] sm:rounded-[2rem] p-2 sm:p-2.5 border border-white/[0.12] bg-[#0a0f1d]/85 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.14)]"
              >
                {/* Architectural corner reticles */}
                <span className="pointer-events-none absolute -top-1.5 -left-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-tl-xl border-t-2 border-l-2 border-cyan-400/70" />
                <span className="pointer-events-none absolute -top-1.5 -right-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-tr-xl border-t-2 border-r-2 border-indigo-400/70" />
                <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-bl-xl border-b-2 border-l-2 border-indigo-400/70" />
                <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-br-xl border-b-2 border-r-2 border-cyan-400/70" />

                <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem] border border-white/[0.08] bg-[#070b15]">
                  <Image
                    src="/Mubashar.webp"
                    alt="Mubashar Ali - Software Engineer and Game Developer"
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 1024px) 320px, 390px"
                    className="object-cover object-top"
                    priority
                  />

                  {/* Edge vignette blending portrait seamlessly into dark theme */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050a]/90 via-transparent to-cyan-500/[0.05]" />

                  {/* Floating frosted identity bar */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 rounded-xl border border-white/[0.14] bg-[#060a14]/88 px-3 sm:px-3.5 py-2 sm:py-2.5 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
                    <div className="flex items-center justify-between gap-2 mb-1 sm:mb-1.5">
                      <p className="font-display text-xs sm:text-[15px] font-bold text-white leading-tight tracking-tight">
                        Mubashar Ali
                      </p>
                      <span className="grid h-6 w-6 sm:h-7 sm:w-7 shrink-0 place-items-center rounded-lg bg-cyan-400/15 border border-cyan-400/30 font-mono text-[10px] sm:text-[11px] font-semibold text-cyan-300">
                        &lt;/&gt;
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                      <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-1.5 sm:px-2 py-0.5 font-mono text-[9.5px] sm:text-[11px] font-medium text-cyan-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
                        Software Engineer
                      </span>
                      <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-md border border-indigo-400/35 bg-indigo-500/15 px-1.5 sm:px-2 py-0.5 font-mono text-[9.5px] sm:text-[11px] font-medium text-indigo-200">
                        <FaGamepad className="text-[9.5px] sm:text-[10px] text-indigo-300" />
                        Game Developer
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Cue */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavClick("#about");
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors text-xs z-10 cursor-pointer"
      >
        <span className="font-mono uppercase tracking-[0.22em] text-[10px]">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-slate-500/70 flex justify-center pt-1.5 bg-white/[0.02]">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"
          />
        </div>
      </motion.a>
    </section>
  );
}
