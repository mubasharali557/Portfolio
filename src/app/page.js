"use client";
import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ScrollProgressIndicator from "@/components/ScrollProgressIndicator";

// Code-split below-the-fold sections while preserving full SSR HTML
const AboutSection = dynamic(() => import("@/components/AboutSection"));
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const ProjectsSection = dynamic(() => import("@/components/ProjectsSection"));
const SkillsSection = dynamic(() => import("@/components/SkillsSection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));

const SECTION_IDS = ["home", "about", "services", "projects", "skills", "contact"];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Off-main-thread IntersectionObserver for accurate active section tracking
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    const observed = new Set();
    const syncSections = () => {
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observer.observe(el);
          observed.add(el);
        }
      }
    };

    syncSections();
    const mainEl = document.querySelector("main");
    const mutationObserver = mainEl
      ? new MutationObserver(syncSections)
      : null;
    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true });
    }

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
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
