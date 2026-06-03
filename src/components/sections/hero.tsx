"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import Image from "next/image";
import { useState, useEffect } from "react";

export function Hero() {
  const titles = [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML Enthusiast"
  ];

  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000); // Change title every 3 seconds
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <Section id="home" className="min-h-[100vh] flex items-center justify-center pt-24 pb-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 lg:w-96 lg:h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 lg:w-96 lg:h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full relative z-10 max-w-7xl mx-auto px-6">
        {/* Left Content */}
        <div className="flex flex-col space-y-10 order-2 lg:order-1 text-center lg:text-left items-center lg:items-start max-w-2xl mx-auto lg:mx-0 w-full">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter leading-[1.1] text-white"
            >
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white/60">
                Rakunathan <br className="hidden md:block lg:hidden" /> Priyatharsan
              </span>
            </motion.h1>

            <div className="flex flex-col gap-2 h-20 md:h-16 overflow-hidden items-center lg:items-start">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="text-foreground/60 font-mono text-sm uppercase tracking-widest"
              >
                IT Undergraduate @RUSL
              </motion.p>

              <div className="relative w-full text-blue-400 font-mono text-lg md:text-xl font-bold uppercase tracking-wide flex justify-center lg:justify-start">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={titleIndex}
                    initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -20, opacity: 0, filter: "blur(10px)" }}
                    transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                    className="absolute whitespace-nowrap"
                  >
                    {titles[titleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="group px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.35)] active:scale-95"
            >
              Contact Me
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/Resume-Rakunathan-Priyatharsan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 text-foreground font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
            >
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center order-1 lg:order-2"
        >
          <div className="relative group">
            {/* Animated Rings */}
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-50" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-[2rem] lg:rounded-[3rem] overflow-hidden border border-white/10 bg-[#1e2333] shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <Image
                src="/my pic.jpeg"
                alt="Rakunathan Priyatharsan"
                fill
                className="object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-110 group-hover:scale-100"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 p-4 rounded-2xl bg-card border border-card-border shadow-2xl backdrop-blur-md z-20 hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-foreground/40 font-bold uppercase tracking-widest">Specialization</p>
                  <p className="text-sm font-bold">Software Eng.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
