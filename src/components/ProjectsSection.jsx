"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaArrowRight,
  FaLaptopCode,
  FaGamepad,
  FaPlay,
} from "react-icons/fa";
import { projects, games } from "@/data/portfolioData";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: (i % 3) * 0.07,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function getHostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ShowcaseCard({ item, index, isFeatured, isGame, immediate }) {
  const indexLabel = String(index + 1).padStart(2, "0");
  const host = getHostname(item.link);
  const categoryLabel = isGame ? "GAME" : "PROJECT";
  const hoverCta = isGame ? "Play Game" : "View Live";
  const footerCta = isGame ? "Play Now" : "View Project";

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : { once: true, amount: 0.1 }}
      custom={index}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={isFeatured ? "md:col-span-1 lg:col-span-3" : ""}
    >
      <SpotlightCard
        glowColor={
          isGame ? "rgba(129, 140, 248, 0.16)" : "rgba(34, 211, 238, 0.14)"
        }
        className={`h-full ${isFeatured ? "lg:p-3" : ""}`}
      >
        <div
          className={`h-full flex flex-col ${
            isFeatured ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-6" : ""
          }`}
        >
          {/* Browser-framed screenshot preview */}
          <div className={`p-2.5 sm:p-3 pb-0 ${isFeatured ? "lg:col-span-7 lg:p-3" : ""}`}>
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#04070f]">
              {/* Minimalist browser chrome bar */}
              <div className="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-white/20 group-hover/spot:bg-rose-400/70 transition-colors" />
                  <span className="h-2 w-2 rounded-full bg-white/20 group-hover/spot:bg-amber-400/70 transition-colors" />
                  <span className="h-2 w-2 rounded-full bg-white/20 group-hover/spot:bg-emerald-400/70 transition-colors" />
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-slate-400 truncate max-w-[56%] sm:max-w-[70%]">
                  {host}
                </span>
                <span className="font-mono text-[10px] text-cyan-400/80 shrink-0">
                  {indexLabel}
                </span>
              </div>

              {/* Image viewport */}
              <div
                className={`relative overflow-hidden ${
                  isFeatured ? "aspect-[16/9.5] sm:aspect-[16/9] lg:aspect-[16/8.6]" : "aspect-[16/9.5] sm:aspect-[16/9]"
                }`}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes={
                    isFeatured
                      ? "(max-width: 1024px) 100vw, 60vw"
                      : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className={`object-cover ${
                    isGame ? "object-center" : "object-top"
                  } transition-transform duration-700 ease-out group-hover/spot:scale-[1.06]`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070f]/90 via-[#04070f]/15 to-transparent opacity-55 group-hover/spot:opacity-85 transition-opacity duration-300" />

                {/* Clickable preview link + desktop hover pill */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${hoverCta} - ${item.title}`}
                  className="absolute inset-0 flex items-center justify-center md:opacity-0 md:group-hover/spot:opacity-100 transition-opacity duration-300"
                >
                  <span className="hidden md:flex items-center gap-2 rounded-full border border-cyan-300/40 bg-[#050a14]/85 backdrop-blur-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.6)] translate-y-3 group-hover/spot:translate-y-0 transition-transform duration-300 hover:bg-cyan-500 hover:border-cyan-400">
                    {hoverCta}
                    {isGame ? (
                      <FaPlay size={10} />
                    ) : (
                      <FaExternalLinkAlt size={11} />
                    )}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Card Details */}
          <div
            className={`p-4 sm:p-6 flex flex-col justify-between flex-1 ${
              isFeatured ? "lg:col-span-5 lg:py-8 lg:pr-8 lg:pl-2" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] sm:text-xs font-medium text-cyan-300/85">
                  {categoryLabel} // {indexLabel}
                </span>
                {isGame && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
                    <FaGamepad className="text-[10px]" />
                    Interactive
                  </span>
                )}
              </div>

              <h3
                className={`font-display font-bold text-white mb-2 group-hover/spot:text-cyan-200 transition-colors ${
                  isFeatured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
                }`}
              >
                {item.title}
              </h3>

              <p
                className={`text-slate-400 leading-relaxed mb-5 ${
                  isFeatured ? "text-sm sm:text-base" : "text-sm line-clamp-3"
                }`}
              >
                {item.desc}
              </p>
            </div>

            <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-3">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] py-1.5 text-sm font-semibold text-cyan-300 hover:text-white active:text-cyan-200 transition-colors"
              >
                <span>{footerCta}</span>
                <FaExternalLinkAlt
                  size={11}
                  className="transition-transform duration-300 group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5"
                />
              </a>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title}`}
                className="grid h-10 w-10 sm:h-9 sm:w-9 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 group-hover/spot:border-cyan-400/40 group-hover/spot:text-cyan-300 active:scale-95 transition-all"
              >
                <FaArrowRight className="text-xs -rotate-45 group-hover/spot:rotate-0 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

const tabs = [
  { id: "projects", label: "Projects", count: projects.length, Icon: FaLaptopCode },
  { id: "games", label: "Games", count: games.length, Icon: FaGamepad },
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState("projects");
  const [hasSwitched, setHasSwitched] = useState(false);

  const handleTabChange = (tabId) => {
    if (tabId === activeTab) return;
    setHasSwitched(true);
    setActiveTab(tabId);
  };

  const items = activeTab === "games" ? games : projects;

  return (
    <section
      id="projects"
      className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-20 md:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Ambient background glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.85, 0.45], y: [0, -24, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 right-0 w-64 h-64 sm:w-[420px] sm:h-[420px] bg-cyan-500/[0.07] blur-[95px] sm:blur-[140px] rounded-full"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          index="03"
          eyebrow="Portfolio"
          title="My"
          highlight={activeTab === "games" ? "Games" : "Projects"}
        />

        {/* Category Switcher Tabs (full-width balanced grid on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-9 sm:mb-12"
        >
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="w-full max-w-xs sm:w-auto sm:max-w-none grid grid-cols-2 sm:inline-flex items-center gap-1.5 rounded-2xl border border-white/[0.1] bg-[#070b15]/85 p-1.5 backdrop-blur-xl shadow-[0_14px_35px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
          >
            {tabs.map(({ id, label, count, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(id)}
                  className={`relative flex items-center justify-center gap-2 sm:gap-2.5 rounded-xl min-h-[44px] px-4 sm:px-6 py-2.5 text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-cyan-500/90 to-indigo-600/90 shadow-[0_6px_22px_-4px_rgba(34,211,238,0.5)]"
                    />
                  )}
                  <Icon className="relative z-10 text-sm shrink-0" />
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-white/[0.06] text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Tab Content Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="tabpanel"
            aria-label={activeTab === "games" ? "Games" : "Projects"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
          >
            {items.map((item, i) => (
              <ShowcaseCard
                key={item.link}
                item={item}
                index={i}
                isFeatured={activeTab === "projects" && i === 0}
                isGame={activeTab === "games"}
                immediate={hasSwitched}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
