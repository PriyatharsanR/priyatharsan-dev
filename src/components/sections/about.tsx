"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export function About() {
  return (
    <Section id="journey" className="py-24 relative">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            About Me
          </h2>
          <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
            Hi, I'm Rakunathan Priyatharsan, an Intern Software Engineer and undergraduate pursuing a BSc in Information Technology at Rajarata University of Sri Lanka. I am passionate about software engineering, Full-stack development, and building practical technology solutions. Alongside backend technologies, I have a strong interest and growing knowledge in Artificial Intelligence and Machine Learning. I enjoy learning modern technologies, solving real-world problems, and developing impactful applications through both academic and industry experience.
          </p>
          <div className="flex flex-wrap gap-3 mt-6 mb-8">
            {["Software Engineering", "Full-stack Development", "Artificial Intelligence", "Machine Learning", "Web Technologies", "Problem Solving"].map((interest) => (
              <span key={interest} className="px-4 py-2 rounded-xl bg-card border border-card-border text-sm font-medium text-emerald-400 shadow-sm hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors cursor-default">
                {interest}
              </span>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 h-full"
        >
          <div className="bg-blue-500 rounded-2xl p-8 flex flex-col justify-end min-h-[240px] transform hover:-translate-y-2 transition-transform duration-300 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-2">12+</h3>
            <p className="text-blue-100 font-semibold tracking-wider text-sm">ACADEMIC PROJECTS</p>
          </div>
          <div className="bg-[#1e2333] rounded-2xl p-8 flex flex-col justify-end min-h-[240px] transform hover:-translate-y-2 transition-transform duration-300 border border-white/5 shadow-xl">
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-2">1</h3>
            <p className="text-gray-400 font-semibold tracking-wider text-sm">YEAR EXP.</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
