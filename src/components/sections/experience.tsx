"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

const experiences = [
  {
    role: "Intern Software Engineer",
    company: "PayMedia (Pvt) Ltd",
    duration: "May 2026 – Present",
    description: [
      "Working as a Software Engineering Intern",
      "Gaining industry experience in backend development and enterprise software systems",
      "Learning and contributing to software development, APIs, databases, and engineering practices"
    ]
  },
  {
    role: "Publicity Team Lead",
    company: "IEEE Student Branch of Rajarata University of Sri Lanka",
    duration: "Feb 2025 – Mar 2026 • 1 yr 2 mos",
    description: [
      "Led publicity and communication activities",
      "Coordinated promotions and student engagement initiatives",
      "Worked collaboratively within IEEE activities and events"
    ]
  },
  {
    role: "Web Development Team Member",
    company: "WIE Affinity Group of IEEE Student Branch of RUSL",
    duration: "Aug 2024 – Aug 2025 • 1 yr 1 mo",
    description: [
      "Contributed to web-related activities and development tasks",
      "Worked with the team on technical and web development initiatives",
      "Supported student community technology projects"
    ]
  }
];

export function Experience() {
  return (
    <Section id="experience" className="py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/5 to-transparent pointer-events-none" />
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
          className="text-3xl md:text-5xl font-bold tracking-tight"
        >
          Professional Journey
        </motion.h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group p-8 rounded-3xl bg-card/60 border border-card-border hover:bg-card hover:scale-[1.01] transition-all duration-300 shadow-sm hover:shadow-xl backdrop-blur-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h3 className="text-2xl font-bold mb-1 group-hover:text-blue-300 transition-colors">{exp.role}</h3>
                <p className="text-[15px] font-medium text-emerald-400/90">{exp.company}</p>
              </div>
              <span className="text-sm font-mono text-foreground/50 font-bold whitespace-nowrap bg-white/5 py-1.5 px-3 rounded-full border border-white/5">
                {exp.duration}
              </span>
            </div>
            <ul className="space-y-3">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start text-foreground/70 text-[15px] leading-relaxed group-hover:text-foreground/90 transition-colors">
                  <span className="mr-3 text-blue-500 font-bold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
