"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { Code2, Cloud, Brain, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: Code2,
    label: "Full-Stack Dev",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    icon: Brain,
    label: "AI / ML",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  },
  {
    icon: Cloud,
    label: "Cloud & AWS",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20"
  }
];

export function About() {
  return (
    <Section id="about" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-500/8 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <SectionHeader
          label="About Me"
          title={
            <>
              A little <span className="text-blue-300">about me.</span>
            </>
          }
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className={cn(sectionTypography.bodyMuted, "mb-4")}>
              I&apos;m <strong className="text-white">Rakunathan Priyatharsan</strong>, a{" "}
              <strong className="text-white">Software Engineer</strong> with experience in full-stack development and a strong interest in artificial intelligence and machine learning.
            </p>

            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              I graduated from <strong className="text-white">Rajarata University of Sri Lanka</strong> with a{" "}
              <strong className="text-white">BSc in Information Technology (Second Class Upper Division)</strong>. I enjoy building applications, solving technical problems and exploring new technologies.
            </p>

            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              I work with Java, Spring Boot, React and Next.js, and I&apos;m currently expanding my knowledge of AWS and cloud computing.
            </p>

            <p className="text-foreground/60 text-base leading-relaxed">
              Outside of work, I enjoy playing cricket.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
            >
              Get in touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            {/* Focus Areas */}
            <div className="grid grid-cols-1 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border ${item.border} ${item.bg} backdrop-blur-sm`}
                >
                  <div className={`w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center ${item.color} flex-shrink-0`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className={`font-semibold text-base ${item.color}`}>{item.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="rounded-xl border-l-4 border-blue-400/60 bg-white/5 px-5 py-4 backdrop-blur-sm">
              <p className="text-foreground/60 italic text-base leading-relaxed">
                &ldquo;Building practical software means creating solutions that are not just functional, but maintainable, scalable, and user-centered.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
