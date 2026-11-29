"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, GraduationCap, Download } from "lucide-react";
import { Section } from "@/components/ui/section";
import Image from "next/image";
import { useState, useEffect } from "react";

const CV_PATH = "/Rakunathan_Priyatharsan_CV.pdf";
const CV_FILENAME = "Rakunathan_Priyatharsan_CV.pdf";

const titles = [
  "Software Engineer",
  "Full-Stack Developer",
  "AI/ML Enthusiast",
];

const highlights = [
  { value: "BSc in IT", label: "Second Class Upper" },
  { value: "PayMedia", label: "Associate SE" },
  { value: "5+", label: "Technical Projects" },
];

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section
      id="home"
      className="min-h-[min(92vh,900px)] flex items-start justify-center pt-28 md:pt-38 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.12) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(100%,800px)] h-[420px] bg-gradient-to-b from-blue-500/15 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-24 w-80 h-80 bg-blue-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-80 h-80 bg-emerald-500/12 rounded-full blur-[100px] pointer-events-none" />

      <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center w-full relative z-10">
        {/* Left — copy */}
        <div className="flex flex-col order-2 lg:order-1 text-center lg:text-left items-center lg:items-start w-full">
          


          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-[3.25rem] lg:text-6xl font-bold tracking-tight leading-[1.08] text-white break-words"
          >
            Hi, I&apos;m{" "}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-cyan-200">
              Rakunathan Priyatharsan
            </span>
          </motion.h1>

          <div className="mt-5 flex flex-col gap-3 items-center lg:items-start w-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-foreground/55 font-mono uppercase tracking-wide sm:tracking-widest text-center lg:text-left"
            >
              <GraduationCap className="w-4 h-4 text-blue-400/80 shrink-0" />
              <span>BSc in Information Technology</span>
              <span aria-hidden="true" className="text-foreground/30">•</span>
              <span>Rajarata University</span>
            </motion.div>

            <div className="relative h-9 md:h-10 w-full max-w-md flex justify-center lg:justify-start overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={titleIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.45, type: "spring", stiffness: 120 }}
                  className="absolute left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-0 text-base sm:text-lg md:text-xl font-bold text-blue-400 font-mono tracking-wide whitespace-nowrap"
                >
                  {titles[titleIndex]}
                </motion.p>
              </AnimatePresence>
              <span className="absolute bottom-0 left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-0 h-0.5 w-28 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start w-full"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm min-w-[7.5rem] text-center lg:text-left"
              >
                <p className="text-lg font-bold text-white leading-none">{item.value}</p>
                <p className="text-xs text-foreground/50 mt-1">{item.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="group relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-base font-semibold flex items-center justify-center gap-2 shadow-[0_0_32px_rgba(59,130,246,0.35)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative flex items-center gap-2">
                Let&apos;s connect
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#projects"
              className="group px-8 py-3.5 rounded-full border border-white/15 bg-white/5 text-base font-semibold text-foreground flex items-center justify-center gap-2 hover:bg-white/10 hover:border-blue-400/40 backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              Explore work
              <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62 }}
            className="mt-5 flex justify-center lg:justify-start w-full"
          >
            <a
              href={CV_PATH}
              download={CV_FILENAME}
              className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/70 hover:text-blue-300 transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-blue-400 group-hover:border-blue-400/50 group-hover:bg-blue-500/15 transition-all">
                <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </span>
              <span>Download CV (PDF)</span>
            </a>
          </motion.div>
        </div>

        {/* Right — portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative flex justify-center order-1 lg:order-2"
        >
          <div className="relative group">
            <div className="absolute inset-0 rounded-[2rem] lg:rounded-[2.5rem] bg-gradient-to-br from-blue-500/30 via-violet-500/20 to-emerald-500/25 blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500 scale-105" />
            <div className="absolute -inset-[2px] rounded-[2.05rem] lg:rounded-[2.55rem] bg-gradient-to-br from-blue-500/50 via-cyan-400/30 to-violet-500/40 opacity-80" />

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-white/15 bg-[#141a2b] shadow-2xl ring-1 ring-white/10">
              <Image
                src="/profile.jpg"
                alt="Rakunathan Priyatharsan"
                fill
                sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 400px"
                className="object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 px-4 py-3 rounded-2xl bg-[#141a2b]/90 border border-white/10 shadow-xl backdrop-blur-md z-20 hidden sm:flex"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-foreground/45 uppercase tracking-wider">Focus</p>
                  <p className="text-sm font-semibold text-white">Software Engineering</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-2 -right-2 md:top-4 md:-right-6 px-3 py-2 rounded-xl bg-[#141a2b]/90 border border-emerald-500/40 shadow-xl backdrop-blur-md z-20 hidden sm:block"
            >
              <p className="text-xs font-semibold text-emerald-300">ASE @ PayMedia</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
