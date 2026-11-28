"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { Briefcase, Building2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExperienceRole {
  role: string;
  duration: string;
  isCurrent?: boolean;
  description: string[];
}

interface ExperienceItem {
  company: string;
  duration?: string;
  roles: ExperienceRole[];
}

const experiences: ExperienceItem[] = [
  {
    company: "PayMedia (Pvt) Ltd",
    duration: "May 2026 – Present",
    roles: [
      {
        role: "Associate Software Engineer",
        duration: "Present",
        isCurrent: true,
        description: []
      },
      {
        role: "Software Engineer Intern",
        duration: "May 2026 – Nov 2026",
        description: [
          "Contributed to full-stack development for banking and fintech applications using Java, Spring Boot, React, and Next.js.",
          "Worked on backend development, API design, database integration, and enterprise software systems.",
          "Collaborated with the engineering team on maintainable frontend and backend features following modern software engineering practices."
        ]
      }
    ]
  },
  {
    company: "IEEE SB of Rajarata University",
    roles: [
      {
        role: "Publicity Team Lead",
        duration: "Feb 2025 – Mar 2026",
        description: [
          "Led publicity and communication activities aiming to maximize visibility and student participation.",
          "Coordinated promotions and student engagement initiatives across multiple digital platforms.",
          "Worked collaboratively within IEEE to bridge the gap between students and technology events."
        ]
      }
    ]
  },
  {
    company: "WIE Affinity Group, IEEE SB RUSL",
    roles: [
      {
        role: "Web Development Member",
        duration: "Aug 2024 – Aug 2025",
        description: [
          "Contributed to web-related activities and core frontend development tasks.",
          "Worked with the team on technical and web development initiatives to support the community.",
          "Supported student community technology projects by building maintainable web interfaces."
        ]
      }
    ]
  }
];

function RoleBullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start gap-3 text-foreground/70 ${sectionTypography.body} leading-relaxed group-hover:text-foreground/90 transition-colors`}
        >
          <span className="text-blue-500 font-bold mt-1 text-base">▹</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  const activeExperience = experiences[activeTab];
  const hasCurrentRole = activeExperience.roles.some((item) => item.isCurrent);
  const isMultiRole = activeExperience.roles.length > 1;

  return (
    <Section id="experience" className="overflow-hidden relative py-12 md:py-25">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 w-full">
        <SectionHeader label="Experience" title="Professional journey" />

        <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start bg-card/20 backdrop-blur-sm p-3 sm:p-4 md:p-6 rounded-2xl border border-white/5">
          
          {/* TABS (Left Col) */}
          <div className="md:col-span-4 flex flex-row md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2 hide-scrollbar relative">
            {/* Sliding Indicator (Desktop Only) */}
            <div className="hidden md:block absolute left-0 w-[2px] bg-white/10 h-full rounded-full" />
            <motion.div 
              className="hidden md:block absolute left-0 w-[2px] bg-blue-500 rounded-full z-10"
              initial={false}
              animate={{ 
                top: `${activeTab * 64}px`,
                height: "56px"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {experiences.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={cn(
                  "relative flex items-center gap-2.5 px-4 py-3 text-left transition-all whitespace-nowrap md:whitespace-normal rounded-xl md:rounded-none md:rounded-r-xl",
                  activeTab === idx 
                    ? "text-blue-400 bg-white/5 md:bg-transparent md:bg-gradient-to-r md:from-blue-500/10 md:to-transparent" 
                    : "text-foreground/60 hover:text-foreground hover:bg-white/5"
                )}
                style={{ height: "56px" }}
              >
                <Building2 className={cn("w-4 h-4 flex-shrink-0 transition-transform duration-300", activeTab === idx ? "scale-110" : "")} />
                <span className={`font-semibold ${sectionTypography.caption} md:text-base`}>{exp.company}</span>
              </button>
            ))}
          </div>

          {/* CONTENT (Right Col) */}
          <div className="md:col-span-8 min-h-0 md:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#131722]/80 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/5 shadow-xl relative overflow-hidden group"
              >
                {/* Decorative Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 blur-[80px] group-hover:bg-blue-500/30 transition-colors duration-500 rounded-full" />

                <div className="relative z-10 space-y-4">
                  {isMultiRole ? (
                    <>
                      {/* Company Header */}
                      <div>
                        <h3 className={`${sectionTypography.cardTitle} font-bold text-white mb-1.5 flex items-center gap-2`}>
                          <Building2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                          {activeExperience.company}
                        </h3>
                        <div className={`flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-emerald-400/90 font-medium ${sectionTypography.caption}`}>
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "w-1.5 h-1.5 rounded-full bg-emerald-400",
                                hasCurrentRole && "animate-pulse"
                              )}
                            />
                            {hasCurrentRole ? "Current" : "Completed"}
                          </span>
                          {activeExperience.duration && (
                            <>
                              <span className="hidden sm:block text-white/20">•</span>
                              <span className={`flex items-center gap-1.5 text-foreground/50 font-mono ${sectionTypography.caption}`}>
                                <Calendar className="w-3.5 h-3.5" />
                                {activeExperience.duration}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <hr className="border-white/5" />

                      {/* Role Progression Timeline */}
                      <div className="relative pl-6 space-y-6 pt-1">
                        <div className="absolute left-[5px] top-3 bottom-3 w-px bg-white/10" />
                        {activeExperience.roles.map((roleItem) => (
                          <div key={roleItem.role} className="relative space-y-3">
                            <span
                              className={cn(
                                "absolute -left-6 top-2 w-[11px] h-[11px] rounded-full border-2",
                                roleItem.isCurrent
                                  ? "bg-emerald-400 border-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                                  : "bg-[#131722] border-blue-400"
                              )}
                            />
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                              <h4 className="text-base md:text-lg font-semibold text-white">
                                {roleItem.role}
                              </h4>
                              {roleItem.isCurrent ? (
                                <span className="inline-flex w-fit items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-mono font-medium text-emerald-300">
                                  {roleItem.duration}
                                </span>
                              ) : (
                                <span className={`flex items-center gap-1.5 text-foreground/50 font-mono ${sectionTypography.caption}`}>
                                  <Calendar className="w-3.5 h-3.5" />
                                  {roleItem.duration}
                                </span>
                              )}
                            </div>
                            <RoleBullets items={roleItem.description} />
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Single-Role Header */}
                      <div>
                        <h3 className={`${sectionTypography.cardTitle} font-bold text-white mb-1.5 flex items-center gap-2`}>
                          <Briefcase className="w-5 h-5 text-blue-400 flex-shrink-0" />
                          {activeExperience.roles[0].role}
                        </h3>
                        <div className={`flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-emerald-400/90 font-medium ${sectionTypography.caption}`}>
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "w-1.5 h-1.5 rounded-full bg-emerald-400",
                                hasCurrentRole && "animate-pulse"
                              )}
                            />
                            {activeExperience.company}
                          </span>
                          <span className="hidden sm:block text-white/20">•</span>
                          <span className={`flex items-center gap-1.5 text-foreground/50 font-mono ${sectionTypography.caption}`}>
                            <Calendar className="w-3.5 h-3.5" />
                            {activeExperience.roles[0].duration}
                          </span>
                        </div>
                      </div>

                      <hr className="border-white/5" />

                      <RoleBullets items={activeExperience.roles[0].description} />
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
