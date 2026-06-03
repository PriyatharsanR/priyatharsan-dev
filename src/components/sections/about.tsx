"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export function About() {
  return (
    <Section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 text-blue-300">My Story</h2>
            <div className="space-y-6 text-foreground/80 text-base md:text-lg leading-relaxed">
              <p>
                Hi, I'm <strong>Rakunathan Priyatharsan</strong>, an IT undergraduate at <strong>Rajarata University of Sri Lanka (RUSL)</strong> and currently working as an <strong>Intern Software Engineer at PayMedia (Pvt) Ltd</strong>.
              </p>
              <p>
                I am passionate about software engineering and enjoy building practical solutions that solve real-world problems. My primary interests lie in <strong>full-stack development</strong>, <strong>web technologies</strong>, and <strong>system design</strong>, while continuously expanding my knowledge in <strong>Artificial Intelligence and Machine Learning</strong>.
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              Through academic, personal, and industry projects, I have gained experience in web development, mobile applications, and AI/ML solutions. I enjoy building practical software, learning modern technologies, and continuously improving my skills as a Software Engineer.
            </p>

            {/* Quote/Highlight Box */}
            <div className="rounded-lg border-l-4 border-blue-400 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-foreground/70 italic font-medium">
                "Building practical software means creating solutions that are not just functional, but maintainable, scalable, and user-centered."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
