"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

const timelineItems = [
  {
    year: "Present",
    title: "Associate Software Engineer",
    organization: "PayMedia (Pvt) Ltd",
    description: "Working as an Associate Software Engineer at PayMedia (Pvt) Ltd following completion of the Software Engineer Internship.",
    isCurrent: true,
  },
  {
    year: "May 2026 - Nov 2026",
    title: "Software Engineer Intern",
    organization: "PayMedia (Pvt) Ltd",
    description: "Contributed to full-stack development for banking and fintech applications using Java, Spring Boot, React, and Next.js alongside backend APIs, databases, and enterprise software systems.",
    isCurrent: false,
  },
  {
    year: "Completed",
    title: "BSc in Information Technology",
    organization: "Rajarata University of Sri Lanka (RUSL)",
    description: "Completed with Second Class Upper Division, focusing on software engineering, full-stack development, and AI/ML solutions.",
    isCurrent: false,
  },
  {
    year: "Completed",
    title: "Diploma in English",
    organization: "ESOFT Metro Campus",
    description: "Comprehensive diploma program focusing on professional and academic english proficiency.",
    isCurrent: false,
  },
  {
    year: "School Education",
    title: "Sithyvinayakar Hindu College",
    organization: "",
    description: "Primary and secondary school education.",
    isCurrent: false,
  }
];

export function Timeline() {
  return (
    <Section id="experience" className="py-32 overflow-hidden">
      <div className="text-center mb-24 relative z-10">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-emerald-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-4"
        >
          TIMELINE
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight"
        >
          The Academic & Professional <br className="hidden md:block" /> Journey
        </motion.h2>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Desktop Vertical line */}
        <div className="absolute left-[50%] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/30 to-blue-500/0 hidden md:block" />

        <div className="space-y-16 relative z-10">
          {timelineItems.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
              >
                {/* Center Node */}
                <div className="hidden md:flex absolute left-[50%] items-center justify-center w-8 h-8 -translate-x-[50%] -translate-y-[50%] top-[50%] z-20 bg-background rounded-full">
                  <div className={`w-3 h-3 rounded-full ${item.isCurrent ? 'bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,1)]' : 'bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]'}`} />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-[45%] ${isEven ? 'md:pr-14 text-left md:text-right' : 'md:pl-14 text-left'}`}>
                  <div className="group p-8 rounded-3xl bg-card/40 border border-card-border hover:bg-card hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(59,130,246,0.1)] backdrop-blur-sm">
                    <span className="text-xs font-mono text-emerald-400 font-bold mb-3 block tracking-widest">{item.year}</span>
                    <h3 className="text-2xl font-bold mb-1 group-hover:text-blue-200 transition-colors">{item.title}</h3>
                    <p className="text-sm font-medium text-blue-400/80 mb-4">{item.organization}</p>
                    <p className="text-[15px] text-foreground/70 leading-relaxed group-hover:text-foreground/90 transition-colors">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
