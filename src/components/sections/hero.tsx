"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import Image from "next/image";

export function Hero() {
  return (
    <Section id="home" className="min-h-[85vh] flex items-center justify-center pt-24 pb-12">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col space-y-6"
        >
          <div className="text-emerald-400 font-mono text-xs md:text-sm tracking-wider uppercase font-semibold">
            INTERN SOFTWARE ENGINEER | IT UNDERGRADUATE @RUSL
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Hello, I'm <br />
            <span className="text-white whitespace-nowrap">
              Rakunathan Priyatharsan.
            </span>
          </h1>
          <p className="text-foreground/70 max-w-lg text-base md:text-lg">
            Passionate about Software Engineering, Full-stack Development, and AI/ML, with experience in academic and real-world projects. Currently growing as an Intern Software Engineer while pursuing a BSc in Information Technology at Rajarata University of Sri Lanka.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#work"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2 hover:bg-blue-600 transition-all hover:scale-105 active:scale-95"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-white/20 text-foreground font-medium flex items-center gap-2 hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
            >
              Contact
            </a>
            <a
              href="/Resume-Rakunathan-Priyatharsan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-white/20 text-foreground font-medium flex items-center gap-2 hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-96 md:w-[340px] md:h-[440px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.15)]">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />
            <Image
              src="/my pic.jpeg"
              alt="Profile"
              fill
              className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 blur-0"
              priority
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
