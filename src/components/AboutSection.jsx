"use client";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGamepad,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCubes,
  FaLayerGroup,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiVercel,
  SiRender,
  SiWebgl,
  SiUnity,
} from "react-icons/si";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const fullStackGroups = [
  {
    category: "Frontend Development",
    items: [
      { label: "React.js", Icon: FaReact, color: "#61DAFB" },
      { label: "Next.js", Icon: SiNextdotjs, color: "#F8FAFC" },
      { label: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
      { label: "HTML", Icon: FaHtml5, color: "#E34F26" },
      { label: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { label: "Node.js", Icon: FaNodeJs, color: "#339933" },
      { label: "Express.js", Icon: SiExpress, color: "#CBD5E1" },
      { label: "REST APIs", Icon: FaServer, color: "#22D3EE" },
      { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    category: "Deployment & Cloud",
    items: [
      { label: "Vercel", Icon: SiVercel, color: "#F8FAFC" },
      { label: "Render", Icon: SiRender, color: "#60A5FA" },
      { label: "MongoDB Atlas", Icon: FaDatabase, color: "#47A248" },
    ],
  },
];

const gameTechItems = [
  { label: "PixiJS", Icon: FaCubes, color: "#EC4899" },
  { label: "Unity", Icon: SiUnity, color: "#E2E8F0" },
  { label: "Phaser.js", Icon: FaGamepad, color: "#A78BFA" },
  { label: "HTML5 Canvas", Icon: FaHtml5, color: "#F97316" },
  { label: "JavaScript Game Dev", Icon: FaJs, color: "#F7DF1E" },
  { label: "WebGL", Icon: SiWebgl, color: "#38BDF8" },
];

const gameFocusTags = [
  "Interactive 2D Games",
  "Casual Games",
  "Puzzle Games",
  "Game Mechanics",
  "Smooth Animations",
  "Responsive Gameplay",
];

function TechBadge({ label, Icon, color, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.92, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -2, scale: 1.04 }}
      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-200 hover:border-cyan-400/35 hover:bg-white/[0.07] transition-colors"
    >
      <Icon className="text-xs sm:text-sm shrink-0" style={{ color }} />
      <span>{label}</span>
    </motion.span>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-20 md:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Ambient top glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.05, 0.96] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-[640px] h-48 sm:h-[280px] bg-indigo-500/10 blur-[90px] sm:blur-[130px] rounded-full"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          index="01"
          eyebrow="Get To Know Me"
          title="About"
          highlight="Me"
        />

        {/* Compact Executive Identity Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 sm:mb-8"
        >
          <SpotlightCard className="p-5 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                <motion.div
                  whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
                  transition={{ duration: 0.45 }}
                  className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/25 border border-cyan-400/30 font-display text-lg sm:text-xl font-bold text-cyan-300"
                >
                  MA
                </motion.div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    Mubashar Ali
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-300">
                    <span className="font-mono text-cyan-300">
                      Software Engineer
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="font-mono text-indigo-300">
                      Game Developer
                    </span>
                    <span className="hidden sm:inline text-slate-600">•</span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400 w-full sm:w-auto">
                      <FaMapMarkerAlt className="text-cyan-400 text-xs shrink-0" />
                      Lahore, Punjab — Pakistan
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-300/90 md:max-w-md leading-relaxed">
                When I&apos;m not coding or designing gameplay systems, I explore
                new technologies, contribute to open-source projects, and
                continuously learn to keep pace with modern engineering.
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Dual Dedicated Biography Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 items-stretch">
          {/* Card 1: Full Stack Software Engineering Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <SpotlightCard
              glowColor="rgba(34, 211, 238, 0.16)"
              className="h-full p-5 sm:p-8 flex flex-col justify-between gap-6 sm:gap-7"
            >
              <div className="space-y-4 sm:space-y-5">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-sky-500/25 border border-cyan-400/35 text-cyan-300 text-lg sm:text-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]">
                      <FaLaptopCode />
                    </div>
                    <div>
                      <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-cyan-300/85">
                        01 // Web Architecture
                      </span>
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-white">
                        Full Stack Development
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Full Stack Narrative */}
                <div className="relative pl-4 sm:pl-5 space-y-3.5 sm:space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-sky-500/60 to-transparent"
                  />
                  <p>
                    I build responsive, scalable, and modern web applications
                    with a focus on clean software engineering and seamless user
                    experiences. From crafting intuitive client interfaces to
                    designing structured server architectures, I turn product
                    ideas into reliable full-stack applications.
                  </p>
                  <p>
                    My workflow covers{" "}
                    <span className="text-cyan-200 font-medium">
                      Frontend Development
                    </span>{" "}
                    with React.js, Next.js, JavaScript, HTML, CSS, and Tailwind
                    CSS;{" "}
                    <span className="text-cyan-200 font-medium">
                      Backend Development
                    </span>{" "}
                    using Node.js, Express.js, and REST APIs;{" "}
                    <span className="text-cyan-200 font-medium">
                      Database Management
                    </span>{" "}
                    in MongoDB; and production{" "}
                    <span className="text-cyan-200 font-medium">
                      Deployment
                    </span>{" "}
                    via Vercel, Render, and MongoDB Atlas.
                  </p>
                </div>
              </div>

              {/* Categorized Tech Badges */}
              <div className="space-y-3.5 sm:space-y-4 pt-4 sm:pt-5 border-t border-white/[0.07]">
                {fullStackGroups.map((group, gIdx) => (
                  <div key={group.category}>
                    <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-2">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {group.items.map((item, idx) => (
                        <TechBadge
                          key={item.label}
                          label={item.label}
                          Icon={item.Icon}
                          color={item.color}
                          delay={gIdx * 0.04 + idx * 0.025}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Game Development Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <SpotlightCard
              glowColor="rgba(129, 140, 248, 0.18)"
              className="h-full p-5 sm:p-8 flex flex-col justify-between gap-6 sm:gap-7"
            >
              <div className="space-y-4 sm:space-y-5">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/25 to-violet-500/25 border border-indigo-400/40 text-indigo-300 text-lg sm:text-xl shadow-[0_0_24px_-6px_rgba(129,140,248,0.45)]">
                      <FaGamepad />
                    </div>
                    <div>
                      <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-indigo-300/90">
                        02 // Interactive Worlds
                      </span>
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-white">
                        Game Development
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Game Development Narrative */}
                <div className="relative pl-4 sm:pl-5 space-y-3.5 sm:space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-gradient-to-b from-indigo-400 via-violet-500/60 to-transparent"
                  />
                  <p>
                    Alongside full-stack engineering, I design and develop{" "}
                    <span className="text-indigo-200 font-medium">
                      interactive 2D games
                    </span>
                    ,{" "}
                    <span className="text-indigo-200 font-medium">
                      casual games
                    </span>
                    , and{" "}
                    <span className="text-indigo-200 font-medium">
                      puzzle games
                    </span>{" "}
                    built around engaging{" "}
                    <span className="text-indigo-200 font-medium">
                      game mechanics
                    </span>
                    , crisp{" "}
                    <span className="text-indigo-200 font-medium">
                      animations
                    </span>
                    , and{" "}
                    <span className="text-indigo-200 font-medium">
                      responsive gameplay experiences
                    </span>{" "}
                    across desktop and mobile screens.
                  </p>
                  <p>
                    I work with modern browser and cross-platform game
                    technologies including PixiJS, Unity, Phaser.js, HTML5
                    Canvas, JavaScript Game Development, and WebGL—bringing
                    together tight game-loop logic, smooth visual feedback, and
                    polished arcade interfaces.
                  </p>
                </div>
              </div>

              {/* Game Tech & Focus Badges */}
              <div className="space-y-3.5 sm:space-y-4 pt-4 sm:pt-5 border-t border-white/[0.07]">
                <div>
                  <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-2">
                    Game Engines & Graphics
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {gameTechItems.map((item, idx) => (
                      <TechBadge
                        key={item.label}
                        label={item.label}
                        Icon={item.Icon}
                        color={item.color}
                        delay={idx * 0.03}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-2">
                    Gameplay Specialties
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {gameFocusTags.map((tag, idx) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.92, y: 6 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: 0.08 + idx * 0.025 }}
                        whileHover={{ y: -2, scale: 1.04 }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-indigo-200"
                      >
                        <FaLayerGroup className="text-[10.5px] sm:text-[11px] text-indigo-300" />
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
