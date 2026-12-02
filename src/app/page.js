"use client";
import { useEffect, useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import ScrollProgressIndicator from "@/components/ScrollProgressIndicator";

const SECTION_IDS = ["home", "about", "services", "projects", "skills", "contact"];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      // Highlight the last section when near the bottom of the page
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      const focusLine = window.innerHeight * 0.35;
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom >= 80) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = useCallback((link) => {
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleDownloadCV = useCallback(() => {
    const link = document.createElement("a");
    link.href = "/Mubashar.pdf";
    link.download = "Mubashar.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative font-sans bg-[#03050a] text-slate-100">
        {/* Subtle atmospheric noise film over desktop viewports */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block fixed inset-0 z-[1] bg-noise-film opacity-60"
        />

        <Navbar
          activeSection={activeSection}
          scrolled={scrolled}
          onNavClick={handleNavClick}
        />

        <ScrollProgressIndicator />

        <main className="relative z-[2]">
          <HeroSection
            onNavClick={handleNavClick}
            onDownloadCV={handleDownloadCV}
          />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
