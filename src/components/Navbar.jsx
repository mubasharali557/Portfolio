"use client";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FaBars, FaTimes, FaArrowRight } from "react-icons/fa";
import { navItems } from "@/data/portfolioData";

export default function Navbar({ activeSection, scrolled, onNavClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (link) => {
    setIsOpen(false);
    onNavClick(link);
  };

  return (
    <>
      {/* Top scroll progress hairline */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 origin-left z-[60] shadow-[0_0_12px_rgba(34,211,238,0.8)]"
        style={{ scaleX }}
      />

      {/* Tap-outside backdrop for open mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "pt-2.5 sm:pt-3 px-3 sm:px-6" : "pt-3 sm:pt-4 px-3 sm:px-8"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto transition-all duration-500 ${
            scrolled || isOpen
              ? "max-w-6xl rounded-2xl bg-[#070b15]/90 backdrop-blur-2xl border border-white/[0.1] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)] px-4 sm:px-5 py-2.5 sm:py-3"
              : "max-w-7xl rounded-2xl bg-[#070b15]/40 backdrop-blur-md border border-white/[0.06] px-4 sm:px-6 py-2.5 sm:py-3.5"
          }`}
        >
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            {/* Brand mark */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#home");
              }}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="group flex items-center gap-2 sm:gap-2.5 cursor-pointer py-1"
            >
              <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-cyan-400/30 text-cyan-300 font-display font-bold text-sm shadow-inner">
                M
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              </span>
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                Mubashar<span className="text-cyan-400">.</span>
              </span>
            </motion.a>

            {/* Desktop navigation capsule */}
            <ul className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.07] p-1 backdrop-blur-xl">
              {navItems.map((item) => {
                const isActive = activeSection === item.link.substring(1);
                return (
                  <li key={item.link}>
                    <a
                      href={item.link}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.link);
                      }}
                      className={`relative block px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-100"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-cyan-500/90 to-indigo-600/90 shadow-[0_4px_18px_-2px_rgba(34,211,238,0.45)]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
              className="btn-sheen hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(34,211,238,0.5)] hover:shadow-[0_12px_28px_-4px_rgba(34,211,238,0.65)] hover:-translate-y-0.5 transition-all duration-300 border border-white/15"
            >
              Contact Me
              <FaArrowRight className="text-xs opacity-90" />
            </a>

            {/* Mobile menu toggle (44x44px touch target) */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="md:hidden grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-slate-100 active:scale-95 hover:text-cyan-300 hover:border-cyan-400/35 transition"
            >
              {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden overflow-hidden"
              >
                <ul className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col gap-1.5 pb-2 max-h-[75vh] overflow-y-auto">
                  {navItems.map((item, i) => {
                    const isActive = activeSection === item.link.substring(1);
                    return (
                      <motion.li
                        key={item.link}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.035 }}
                      >
                        <a
                          href={item.link}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.link);
                          }}
                          className={`flex items-center justify-between min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-medium transition ${
                            isActive
                              ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/15 text-cyan-300 border border-cyan-400/25"
                              : "text-slate-300 active:bg-white/[0.08] hover:bg-white/[0.05] hover:text-white"
                          }`}
                        >
                          <span>{item.name}</span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                          )}
                        </a>
                      </motion.li>
                    );
                  })}
                  <li className="mt-2 pt-1">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick("#contact");
                      }}
                      className="btn-sheen flex items-center justify-center gap-2 min-h-[46px] bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-3 rounded-xl shadow-lg shadow-cyan-500/20 text-sm font-semibold text-white active:scale-[0.99] transition"
                    >
                      Contact Me
                      <FaArrowRight className="text-xs" />
                    </a>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  );
}
