"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

const AUTO_ADVANCE_MS = 6000;

/** Background motif per service, drawn in the service's own colour. */
function patternStyle(pattern, rgb) {
  const c = (a) => `rgba(${rgb}, ${a})`;
  switch (pattern) {
    case "grid":
      return {
        backgroundImage: `linear-gradient(${c(0.09)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.09)} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      };
    case "dots":
      return {
        backgroundImage: `radial-gradient(${c(0.22)} 1.5px, transparent 1.5px)`,
        backgroundSize: "18px 18px",
      };
    case "circuit":
      return {
        backgroundImage: `radial-gradient(${c(0.35)} 2px, transparent 2.5px), linear-gradient(${c(0.08)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.08)} 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
        backgroundPosition: "-24px -24px, 0 0, 0 0",
      };
    case "pixels":
      return {
        backgroundImage: `conic-gradient(${c(0.08)} 25%, transparent 0 50%, ${c(0.08)} 0 75%, transparent 0)`,
        backgroundSize: "24px 24px",
      };
    case "browser":
      return {
        backgroundImage: `linear-gradient(${c(0.1)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.1)} 30%, transparent 30%)`,
        backgroundSize: "100% 22px, 100% 4px",
        backgroundPosition: "0 0, 0 9px",
      };
    case "rings":
      return {
        backgroundImage: `repeating-radial-gradient(circle at 100% 0%, ${c(0.1)} 0 1px, transparent 1px 26px)`,
      };
    case "blueprint":
      return {
        backgroundImage: `linear-gradient(${c(0.14)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.14)} 1px, transparent 1px), linear-gradient(${c(0.05)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.05)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px, 60px 60px, 12px 12px, 12px 12px",
      };
    case "table":
      return {
        backgroundImage: `linear-gradient(${c(0.1)} 1px, transparent 1px), linear-gradient(90deg, ${c(0.12)} 1px, transparent 1px)`,
        backgroundSize: "100% 28px, 120px 100%",
      };
    case "flow":
      return {
        // Dashed "data streams" running across the panel
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='26' height='24'><rect width='14' height='1.5' fill='rgba(${rgb},0.3)'/><circle cx='20' cy='0.75' r='1.5' fill='rgba(${rgb},0.4)'/></svg>`
        )}")`,
        backgroundSize: "26px 24px",
      };
    case "diagonal":
    default:
      return {
        backgroundImage: `repeating-linear-gradient(45deg, ${c(0.07)} 0 1px, transparent 1px 14px)`,
      };
  }
}

export default function ServiceDetail({ service, index }) {
  const { icon: Icon, title, desc, accent, rgb, pattern, signature, tech, phases } = service;
  const c = (a) => `rgba(${rgb}, ${a})`;

  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const paused = hovering || picked;

  // Gently cycle through the process until the visitor interacts with it.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setActive((a) => (a + 1) % phases.length),
      AUTO_ADVANCE_MS
    );
    return () => clearInterval(id);
  }, [paused, phases.length]);

  const phase = phases[active];
  const totalItems = phases.reduce((n, p) => n + p.items.length, 0);
  const bg = patternStyle(pattern, rgb);

  return (
    <div
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <SpotlightCard
        glowColor={c(0.16)}
        className="p-5 sm:p-7 lg:p-8"
        style={{ borderColor: c(0.22) }}
      >
        {/* Service-specific background motif, fading in from the right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(110deg,transparent_25%,#000_100%)]"
          style={bg}
        />
        {/* Oversized watermark icon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-6 text-[11rem] sm:text-[14rem] leading-none rotate-[-12deg]"
          style={{ color: c(0.05) }}
        >
          <Icon />
        </div>
        {/* Soft colour wash at the top-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl"
          style={{ background: c(0.12) }}
        />

        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          {/* Left: service header, matching the service cards */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between mb-5 sm:mb-6">
              <div className="relative">
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accent} blur-xl opacity-50`}
                />
                <motion.div
                  initial={{ rotate: -20, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  whileHover={{ rotate: 8, scale: 1.12 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className={`relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-white text-lg sm:text-xl shadow-lg`}
                >
                  <Icon />
                </motion.div>
              </div>
              <span className="font-mono text-xs" style={{ color: c(0.8) }}>
                {index}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-2.5">
              {title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>

            {/* Signature: a tiny terminal line unique to each service */}
            <div
              className="mt-5 flex items-center gap-2 overflow-hidden rounded-lg border bg-black/30 px-3 py-2 font-mono text-[11px] sm:text-xs"
              style={{ borderColor: c(0.18) }}
            >
              <span style={{ color: c(0.9) }}>$</span>
              <span className="truncate text-slate-300">{signature}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-3.5 w-[7px] shrink-0 animate-pulse"
                style={{ background: c(0.85) }}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {tech.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04 }}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300"
                >
                  {t}
                </motion.span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                [totalItems, "Capabilities"],
                [phases.length, "Process Stages"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <div className="font-display text-xl font-bold" style={{ color: c(1) }}>
                    {value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <div className="pt-4 border-t border-white/[0.06]">
                <motion.div
                  initial={{ width: 40 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-[2px] rounded-full bg-gradient-to-r ${accent}`}
                />
              </div>
            </div>
          </div>

          {/* Right: the service's process, from first step to delivery */}
          <div className="flex flex-col min-w-0">
            <div
              role="tablist"
              aria-label={`${title} process`}
              className="relative grid grid-cols-4 gap-2"
            >
              {phases.map((p, i) => {
                const PhaseIcon = p.icon;
                const isActive = i === active;
                const isDone = i < active;
                return (
                  <button
                    key={p.id}
                    role="tab"
                    id={`${service.id}-tab-${p.id}`}
                    aria-selected={isActive}
                    aria-controls={`${service.id}-panel`}
                    onClick={() => {
                      setActive(i);
                      setPicked(true);
                    }}
                    className={`group/step relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border px-1 py-3 text-center transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                      isActive ? "" : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14]"
                    }`}
                    style={
                      isActive
                        ? { borderColor: c(0.45), background: c(0.08) }
                        : undefined
                    }
                  >
                    <span
                      className={`grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-lg text-sm transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${accent} text-white shadow-lg`
                          : isDone
                          ? ""
                          : "bg-white/[0.04] text-slate-400 group-hover/step:text-slate-200"
                      }`}
                      style={isDone ? { background: c(0.14), color: c(0.95) } : undefined}
                    >
                      <PhaseIcon />
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      0{i + 1}
                    </span>
                    <span
                      className={`text-[11px] sm:text-sm font-semibold ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {p.label}
                    </span>
                    {isActive && !paused && (
                      <motion.span
                        key={`progress-${active}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                        className={`absolute bottom-0 left-2 right-2 h-[2px] origin-left rounded-full bg-gradient-to-r ${accent}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`${service.id}-panel`}
              role="tabpanel"
              aria-labelledby={`${service.id}-tab-${phase.id}`}
              className="mt-5 min-h-[20rem] sm:min-h-[15rem]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="mb-4 text-sm text-slate-400">
                    <span className="font-semibold" style={{ color: c(1) }}>
                      {phase.label}:
                    </span>{" "}
                    {phase.summary}
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {phase.items.map((item, j) => {
                      const ItemIcon = item.icon;
                      return (
                        <motion.li
                          key={item.title}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 + j * 0.06, duration: 0.3 }}
                          whileHover={{ y: -3 }}
                          className="group/item flex gap-3 rounded-xl border border-white/[0.06] bg-[#0a0f1c]/70 p-3.5 transition-colors hover:border-[var(--item-c)]"
                          style={{ "--item-c": c(0.35) }}
                        >
                          <span
                            className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm transition-transform duration-300 group-hover/item:scale-110 group-hover/item:rotate-6"
                            style={{ background: c(0.12), color: c(1) }}
                          >
                            <ItemIcon />
                          </span>
                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold text-white">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {item.desc}
                            </p>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
