"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Briefcase, Building2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    role: "Intern Software Engineer",
    company: "PayMedia (Pvt) Ltd",
    duration: "May 2026 – Present",
    description: [
      "Working as a Software Engineering Intern within the core product team.",
      "Gaining industry experience in backend development and enterprise software systems.",
      "Learning and contributing to scalable software development, API design, databases, and modern engineering practices."
    ]
  },
  {
    role: "Publicity Team Lead",
    company: "IEEE SB of Rajarata University",
    duration: "Feb 2025 – Mar 2026",
    description: [
      "Led publicity and communication activities aiming to maximize visibility and student participation.",
      "Coordinated promotions and student engagement initiatives across multiple digital platforms.",
      "Worked collaboratively within IEEE to bridge the gap between students and technology events."
    ]
  },
  {
    role: "Web Development Member",
    company: "WIE Affinity Group, IEEE SB RUSL",
    duration: "Aug 2024 – Aug 2025",
    description: [
      "Contributed to web-related activities and core frontend development tasks.",
      "Worked with the team on technical and web development initiatives to support the community.",
      "Supported student community technology projects by building maintainable web interfaces."
    ]
  }
];

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Section id="experience" className="py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/5 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-16 relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-4"
          >
            EXPERIENCE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          >
            Professional <span className="text-white/40 italic font-serif">Journey</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start mt-12 bg-card/20 backdrop-blur-sm p-4 md:p-8 rounded-[2rem] border border-white/5">
          
          {/* TABS (Left Col) */}
          <div className="md:col-span-4 flex flex-row md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2 hide-scrollbar relative">
            {/* Sliding Indicator (Desktop Only) */}
            <div className="hidden md:block absolute left-0 w-[2px] bg-white/10 h-full rounded-full" />
            <motion.div 
              className="hidden md:block absolute left-0 w-[2px] bg-blue-500 rounded-full z-10"
              initial={false}
              animate={{ 
                top: `${activeTab * 72}px`, // approximate height of tab
                height: "64px" // height of tab bg
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {experiences.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={cn(
                  "relative flex items-center gap-3 px-6 py-5 text-left transition-all whitespace-nowrap md:whitespace-normal rounded-xl md:rounded-none md:rounded-r-xl",
                  activeTab === idx 
                    ? "text-blue-400 bg-white/5 md:bg-transparent md:bg-gradient-to-r md:from-blue-500/10 md:to-transparent" 
                    : "text-foreground/60 hover:text-foreground hover:bg-white/5"
                )}
                style={{ height: "64px" }}
              >
                <Building2 className={cn("w-5 h-5 flex-shrink-0 transition-transform duration-300", activeTab === idx ? "scale-110" : "")} />
                <span className="font-semibold text-sm md:text-base">{exp.company}</span>
              </button>
            ))}
          </div>

          {/* CONTENT (Right Col) */}
          <div className="md:col-span-8 min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#131722]/80 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden group"
              >
                {/* Decorative Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 blur-[80px] group-hover:bg-blue-500/30 transition-colors duration-500 rounded-full" />

                <div className="relative z-10 space-y-6">
                  {/* Header */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center gap-3">
                      <Briefcase className="w-6 h-6 text-blue-400" />
                      {experiences[activeTab].role}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-emerald-400/90 font-medium text-sm md:text-base">
                      <span className="flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                         {experiences[activeTab].company}
                      </span>
                      <span className="hidden sm:block text-white/20">•</span>
                      <span className="flex items-center gap-1.5 text-foreground/50 font-mono">
                        <Calendar className="w-4 h-4" />
                        {experiences[activeTab].duration}
                      </span>
                    </div>
                  </div>

                  <hr className="border-white/5" />

                  {/* Bullet Points */}
                  <ul className="space-y-4">
                    {experiences[activeTab].description.map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-foreground/70 text-base md:text-lg leading-relaxed group-hover:text-foreground/90 transition-colors">
                        <span className="text-blue-500 font-bold mt-1.5 text-xl">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
