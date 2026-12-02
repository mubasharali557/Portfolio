"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCopy,
  FaCheck,
} from "react-icons/fa";
import { socials } from "@/data/portfolioData";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function ContactSection() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mubasharali.web@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        "service_zss5kpd",
        "template_5rhzfxy",
        e.target,
        "JwWYq_RFEMIMVvESx"
      );
      setStatus({ type: "success", text: "Message sent successfully!" });
      e.target.reset();
    } catch (error) {
      setStatus({
        type: "error",
        text: "Failed to send message, try again later.",
      });
      console.error(error);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-4 sm:px-8 lg:px-16 py-16 sm:py-20 md:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-56 sm:w-[560px] sm:h-[420px] bg-cyan-500/[0.08] blur-[100px] sm:blur-[150px] rounded-full"
      />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          index="05"
          eyebrow="Get In Touch"
          title="Contact"
          highlight="Me"
        />

        <SpotlightCard className="p-5 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 space-y-5 sm:space-y-6"
            >
              <div>
                <h3 className="font-display text-xl sm:text-3xl font-bold text-white mb-2.5 sm:mb-3">
                  Let&apos;s work together ✨
                </h3>
                <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                  Feel free to reach out for collaborations or just a friendly
                  hello. I&apos;m always open to discussing new projects and
                  opportunities.
                </p>
              </div>

              <ul className="space-y-3 sm:space-y-3.5">
                <motion.li
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: 0.08, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between gap-2.5 sm:gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 sm:p-3.5 hover:border-cyan-400/35 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                      <FaEnvelope />
                    </span>
                    <a
                      href="mailto:mubasharali.web@gmail.com"
                      className="text-[13px] sm:text-base text-slate-200 hover:text-cyan-300 transition-colors truncate"
                    >
                      mubasharali.web@gmail.com
                    </a>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-400 hover:text-cyan-300 hover:border-cyan-400/30 active:scale-95 transition"
                  >
                    {copied ? (
                      <FaCheck className="text-xs text-emerald-400" />
                    ) : (
                      <FaCopy className="text-xs" />
                    )}
                  </motion.button>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: 0.14, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 sm:gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 sm:p-3.5 hover:border-cyan-400/35 transition-colors"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                    <FaPhone />
                  </span>
                  <span className="text-[13.5px] sm:text-base text-slate-200">
                    0324-5233273 / 0314-0434545
                  </span>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 sm:gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 sm:p-3.5 hover:border-cyan-400/35 transition-colors"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                    <FaMapMarkerAlt />
                  </span>
                  <span className="text-[13.5px] sm:text-base text-slate-200">
                    Pakistan (Lahore, Punjab)
                  </span>
                </motion.li>
              </ul>

              <div className="pt-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Connect
                </p>
                <div className="flex flex-wrap gap-3">
                  {socials.map((social, i) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.label}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        initial={{ opacity: 0, scale: 0.85, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ delay: 0.15 + i * 0.05, type: "spring" }}
                        whileHover={{ scale: 1.12, y: -4, rotate: -4 }}
                        whileTap={{ scale: 0.94 }}
                        className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-xl transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08]"
                        style={{ color: social.color }}
                      >
                        <Icon />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Contact Form (16px inputs prevent iOS Safari zoom) */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-7 flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="from_name"
                    type="text"
                    placeholder="Enter your Name"
                    className="w-full min-h-[48px] rounded-xl border border-white/[0.1] bg-[#040710]/70 px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400/70 focus:bg-[#070c18] focus:ring-2 focus:ring-cyan-400/20"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="from_email"
                    type="email"
                    placeholder="Enter your Email"
                    className="w-full min-h-[48px] rounded-xl border border-white/[0.1] bg-[#040710]/70 px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400/70 focus:bg-[#070c18] focus:ring-2 focus:ring-cyan-400/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-slate-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Enter Your Subject"
                  className="w-full min-h-[48px] rounded-xl border border-white/[0.1] bg-[#040710]/70 px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400/70 focus:bg-[#070c18] focus:ring-2 focus:ring-cyan-400/20"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Enter Your Message"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#040710]/70 px-4 py-3.5 text-base text-white placeholder-slate-500 outline-none transition-all resize-none focus:border-cyan-400/70 focus:bg-[#070c18] focus:ring-2 focus:ring-cyan-400/20"
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: sending ? 1 : 1.015, y: sending ? 0 : -2 }}
                whileTap={{ scale: sending ? 1 : 0.985 }}
                className={`btn-sheen group mt-1 min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 py-3.5 px-6 font-semibold text-base text-white border border-white/15 shadow-[0_12px_32px_-8px_rgba(34,211,238,0.5)] transition-all ${
                  sending
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:shadow-[0_16px_40px_-6px_rgba(34,211,238,0.7)]"
                }`}
              >
                <FaPaperPlane
                  className={
                    sending
                      ? "animate-pulse"
                      : "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                />
                {sending ? "Sending..." : "Send Message"}
              </motion.button>

              <AnimatePresence>
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                      status.type === "success"
                        ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-400/30 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {status.text}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
