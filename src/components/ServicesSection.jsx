"use client";
import { motion } from "framer-motion";
import { services } from "@/data/portfolioData";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.07,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ServicesSection() {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                custom={i}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="h-full"
              >
                <SpotlightCard
                  glowColor={service.glow}
                  className="h-full p-5 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    {/* Card top row: Icon chamber + monospace index */}
                    <div className="flex items-start justify-between mb-5 sm:mb-6">
                      <div className="relative">
                        <div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.accent} blur-xl opacity-30 group-hover/spot:opacity-65 transition-opacity duration-500`}
                        />
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.12 }}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                          className={`relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl bg-gradient-to-br ${service.accent} text-white text-lg sm:text-xl shadow-lg group-hover/spot:scale-110 group-hover/spot:rotate-3 transition-transform duration-300`}
                        >
                          <Icon />
                        </motion.div>
                      </div>
                      <span className="font-mono text-xs text-slate-500 group-hover/spot:text-cyan-300 transition-colors">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2 sm:mb-2.5 group-hover/spot:text-cyan-200 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  {/* Animated bottom accent beam */}
                  <div className="mt-6 sm:mt-7 pt-4 border-t border-white/[0.06]">
                    <div
                      className={`h-[2px] w-10 group-hover/spot:w-full rounded-full bg-gradient-to-r ${service.accent} transition-all duration-500`}
                    />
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
