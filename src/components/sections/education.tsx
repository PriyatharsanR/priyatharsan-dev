"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const educations = [
  {
    institution: "Rajarata University of Sri Lanka (RUSL)",
    degree: "Bachelor of Science (BSc) in Information Technology",
    duration: "2023 – Present",
    type: "Undergraduate",
    accent: "emerald",
    icon: <GraduationCap className="w-6 h-6 text-emerald-400" />
  },
  {
    institution: "ESOFT Metro Campus",
    degree: "Diploma in English",
    duration: "Completed",
    type: "Diploma",
    accent: "blue",
    icon: <Award className="w-6 h-6 text-blue-400" />
  },
  {
    institution: "Sithyvinayakar Hindu College",
    degree: "School Education",
    duration: "Completed",
    type: "Primary & Secondary",
    accent: "violet",
    icon: <BookOpen className="w-6 h-6 text-purple-400" />
  }
];

export function Education() {
  return (
    <Section id="education" className="py-20 md:py-24 overflow-hidden relative">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-end mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Education
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">Academic milestones</h2>
            <p className="mt-4 max-w-2xl text-foreground/70 leading-7">
              A clear progression through university, diploma, and school education with a focus on technology, communication and structured learning.
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-foreground/60 hidden md:inline-flex">
            Distinct timeline design
          </div>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-8 top-6 bottom-6 w-px bg-gradient-to-b from-cyan-500/0 via-cyan-500/40 to-cyan-500/0" />

          <div className="space-y-8">
            {educations.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111827]/80 p-6 md:p-8 shadow-2xl backdrop-blur-xl hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-[#16202b] transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-20" />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
                  <div className="flex items-center justify-center h-16 w-16 rounded-3xl border border-white/10 bg-white/5 text-foreground/80 shadow-lg">
                    {edu.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/60">
                      <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.32em] ${edu.accent === "emerald" ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" : edu.accent === "blue" ? "border-blue-500/20 bg-blue-500/10 text-blue-300" : "border-violet-500/20 bg-violet-500/10 text-violet-300"}`}>
                        {edu.type}
                      </span>
                      <span>{edu.duration}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">{edu.degree}</h3>
                    <p className="mt-2 text-base leading-7 text-foreground/70">{edu.institution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
