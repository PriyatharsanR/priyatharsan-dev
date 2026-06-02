"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

const educations = [
  {
    institution: "Rajarata University of Sri Lanka (RUSL)",
    degree: "Bachelor of Science (BSc) in Information Technology",
    duration: "2023 – Present",
    type: "Undergraduate",
  },
  {
    institution: "ESOFT Metro Campus",
    degree: "Diploma in English",
    duration: "Completed",
    type: "Diploma",
  },
  {
    institution: "Sithyvinayakar Hindu College",
    degree: "School Education",
    duration: "Completed",
    type: "Primary & Secondary",
  }
];

export function Education() {
  return (
    <Section id="education" className="py-24 relative">
      <div className="text-center mb-16 relative z-10">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-emerald-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-4"
        >
          EDUCATION
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight"
        >
          Academic Background
        </motion.h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {educations.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col md:flex-row relative group"
          >
            {/* Left Timeline Indicator */}
            <div className="hidden md:flex flex-col items-center mr-8">
              <div className="w-12 h-12 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-card shadow-sm group-hover:border-emerald-500 transition-colors z-10">
                <div className="w-3 h-3 rounded-full bg-emerald-400 group-hover:scale-150 transition-transform shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
              </div>
              {idx !== educations.length - 1 && (
                <div className="w-px h-full bg-gradient-to-b from-emerald-500/30 to-transparent absolute top-12 bottom-[-2rem] group-hover:from-emerald-500/50 transition-colors" />
              )}
            </div>

            {/* Content Card */}
            <div className="flex-1 p-8 rounded-3xl bg-card border border-card-border hover:border-emerald-500/30 hover:scale-[1.01] transition-all duration-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex flex-col md:flex-row justify-between mb-4 md:items-start gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{edu.degree}</h3>
                  <p className="text-emerald-400 font-medium text-sm md:text-base">{edu.institution}</p>
                </div>
                <div className="text-right flex flex-col md:items-end gap-1">
                  <span className="text-xs font-mono text-foreground/50 tracking-widest font-bold uppercase bg-white/5 py-1 px-3 rounded-md border border-white/5">
                    {edu.duration}
                  </span>
                  <span className="text-xs text-foreground/40 font-semibold">{edu.type}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
