"use client";
import { motion, MotionConfig } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaFacebook,
} from "react-icons/fa";

const footerLinks = [
  { href: "https://linkedin.com", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/mubasharali557", label: "GitHub", Icon: FaGithub },
  { href: "https://wa.me/923245233273", label: "WhatsApp", Icon: FaWhatsapp },
  { href: "https://facebook.com", label: "Facebook", Icon: FaFacebook },
];

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative bg-[#03050a] border-t border-white/[0.08] text-slate-300 pt-8 pb-20 md:py-8 px-4 sm:px-8 lg:px-16 overflow-hidden">
        {/* Animated luminous top divider highlight */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 origin-center bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        />

        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center md:text-left"
          >
            <span className="font-display text-lg font-bold tracking-tight bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
              Mubashar<span className="text-cyan-400">.</span>
            </span>
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
            <p className="text-xs sm:text-sm text-slate-400">
              Mubashar Ali. All rights reserved.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {footerLinks.map(({ href, label, Icon }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                initial={{ opacity: 0, y: 12, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  delay: i * 0.07,
                  duration: 0.4,
                  type: "spring",
                  stiffness: 280,
                  damping: 20,
                }}
                whileHover={{ y: -4, scale: 1.1, rotate: -4 }}
                whileTap={{ scale: 0.94 }}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-cyan-300/90 text-lg hover:text-white hover:border-cyan-400/45 hover:bg-cyan-400/10 active:scale-95 transition-colors duration-300"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}

