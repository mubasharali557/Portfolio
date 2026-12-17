"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/data/servicesData";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import ServiceDetail from "./ServiceDetail";

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const pad = (n) => String(n).padStart(2, "0");

export default function ServicesSection() {
  const [selected, setSelected] = useState(0);
  const detailRef = useRef(null);
  const service = services[selected];

  const select = (i) => {
    setSelected(i);
    // On small screens the detail panel can be off-screen: bring it into view.
    const el = detailRef.current;
    if (!el) return;
    const { top } = el.getBoundingClientRect();
    if (top > window.innerHeight * 0.6 || top < 0) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-20 md:py-28 bg-[#050812]/80 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle radial dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dots-subtle opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_100%)]"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          index="02"
          eyebrow="What I Offer"
          title="My"
          highlight="Services"
        />

        {/* Service picker: one card per category, in the original card style */}
        <div
          role="tablist"
          aria-label="Services"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === selected;
            return (
              <motion.button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="service-detail"
                onClick={() => select(i)}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                custom={i}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="h-full text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <SpotlightCard
                  glowColor={`rgba(${s.rgb}, 0.16)`}
                  className="h-full p-4 sm:p-5 flex flex-col justify-between"
                  style={
                    isActive
                      ? {
                          borderColor: `rgba(${s.rgb}, 0.55)`,
                          boxShadow: `0 0 0 1px rgba(${s.rgb}, 0.15), 0 12px 40px -12px rgba(${s.rgb}, 0.45)`,
                        }
                      : undefined
                  }
                >
                  {isActive && (
                    <motion.div
                      layoutId="service-active-wash"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl"
                      style={{
                        background: `radial-gradient(120% 80% at 0% 0%, rgba(${s.rgb}, 0.14), transparent 60%)`,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className="relative">
                        <div
                          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${s.accent} blur-lg transition-opacity duration-500 ${
                            isActive ? "opacity-70" : "opacity-25 group-hover/spot:opacity-60"
                          }`}
                        />
                        <div
                          className={`relative grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-white text-base sm:text-lg shadow-lg transition-transform duration-300 group-hover/spot:scale-110 group-hover/spot:rotate-6`}
                        >
                          <Icon />
                        </div>
                      </div>
                      <span
                        className="font-mono text-[11px] transition-colors"
                        style={{ color: isActive ? `rgb(${s.rgb})` : "rgb(100, 116, 139)" }}
                      >
                        {pad(i + 1)}
                      </span>
                    </div>

                    <h3
                      className="font-display text-sm sm:text-base font-bold leading-snug transition-colors"
                      style={{ color: isActive ? `rgb(${s.rgb})` : "#fff" }}
                    >
                      {s.title}
                    </h3>
                    <p className="hidden sm:block mt-1.5 text-slate-400 text-xs leading-relaxed line-clamp-2">
                      {s.desc}
                    </p>
                  </div>

                  {/* Accent beam: full width on the selected card */}
                  <div className="relative mt-4 pt-3 border-t border-white/[0.06]">
                    <div
                      className={`h-[2px] rounded-full bg-gradient-to-r ${s.accent} transition-all duration-500 ${
                        isActive ? "w-full" : "w-8 group-hover/spot:w-full"
                      }`}
                    />
                  </div>
                </SpotlightCard>
              </motion.button>
            );
          })}
        </div>

        {/* Detail panel for the selected service */}
        <div
          ref={detailRef}
          id="service-detail"
          role="tabpanel"
          aria-label={service.title}
          className="mt-4 sm:mt-6 scroll-mt-24"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceDetail service={service} index={pad(selected + 1)} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
