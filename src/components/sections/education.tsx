"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { GraduationCap, Award, BookOpen, ExternalLink } from "lucide-react";

interface EducationItem {
  institution: string;
  degree: string;
  classification?: string;
  duration: string;
  type: string;
  accent: "emerald" | "blue" | "violet";
  icon: React.ReactNode;
  certificatePdf?: string;
}

const educations: EducationItem[] = [
  {
    institution: "Rajarata University of Sri Lanka (RUSL)",
    degree: "Bachelor of Science (BSc) in Information Technology",
    classification: "Second Class Upper Division",
    duration: "Completed",
    type: "Bachelor's Degree",
    accent: "emerald",
    icon: <GraduationCap className="w-5 h-5 text-emerald-400" />
  },
  {
    institution: "ESOFT Metro Campus",
    degree: "Diploma in English",
    duration: "Completed",
    type: "Diploma",
    accent: "blue",
    icon: <Award className="w-5 h-5 text-blue-400" />,
    certificatePdf: "/Diploma in English_Esoft.png"
  },
  {
    institution: "Sithyvinayakar Hindu College",
    degree: "G.C.E A/L - Commerce Stream",
    duration: "Completed",
    type: "Advanced Level",
    accent: "violet",
    icon: <BookOpen className="w-5 h-5 text-purple-400" />
  }
];

export function Education() {
  return (
    <Section id="education" className="overflow-hidden relative">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none" />
      <div className="relative z-10">
        <SectionHeader
          label="Education"
          title="Academic milestones"
          description="A clear progression through university, diploma, and school education with a focus on technology, communication and structured learning."
          accent="cyan"
        />

        <div className="relative">
          <div className="hidden lg:block absolute left-7 top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500/0 via-cyan-500/40 to-cyan-500/0" />

          <div className="space-y-5">
            {educations.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827]/80 p-5 md:p-6 shadow-xl backdrop-blur-xl hover:-translate-y-0.5 hover:border-cyan-300/20 hover:bg-[#16202b] transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-20" />
                <div className="relative flex flex-col gap-4 md:flex-row md:items-start">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl border border-white/10 bg-white/5 text-foreground/80 shadow-lg flex-shrink-0">
                    {edu.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className={`flex flex-wrap items-center gap-2 ${sectionTypography.caption} text-foreground/60`}>
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${edu.accent === "emerald" ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" : edu.accent === "blue" ? "border-blue-500/20 bg-blue-500/10 text-blue-300" : "border-violet-500/20 bg-violet-500/10 text-violet-300"}`}>
                        {edu.type}
                      </span>
                      <span>{edu.duration}</span>
                    </div>
                    <h3 className={`mt-2 ${sectionTypography.cardTitle} font-semibold tracking-tight text-white`}>{edu.degree}</h3>
                    <p className={`mt-1 ${sectionTypography.body} leading-relaxed text-foreground/70`}>{edu.institution}</p>
                    {edu.classification && (
                      <span className="mt-2.5 inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                        {edu.classification}
                      </span>
                    )}
                    {edu.certificatePdf && (
                      <a href={edu.certificatePdf} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" /> View Certification
                      </a>
                    )}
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
