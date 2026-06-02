"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Server, Wrench, Lightbulb } from "lucide-react";

const skillCategories = [
  {
    title: "Backend Engineering",
    icon: <Server className="w-6 h-6" />,
    skills: ["Java", "Spring Boot", "REST APIs", "JWT", "PostgreSQL"],
    color: "from-blue-500/20 to-transparent",
    borderColor: "group-hover:border-blue-500/50",
    iconColor: "text-blue-400"
  },
  {
    title: "Tools & DevOps",
    icon: <Wrench className="w-6 h-6" />,
    skills: ["Git", "Docker", "Kubernetes", "Postman", "Linux"],
    color: "from-emerald-500/20 to-transparent",
    borderColor: "group-hover:border-emerald-500/50",
    iconColor: "text-emerald-400"
  },
  {
    title: "Software Concepts",
    icon: <Lightbulb className="w-6 h-6" />,
    skills: ["OOP", "Clean Code", "Microservices", "Unit Testing"],
    color: "from-purple-500/20 to-transparent",
    borderColor: "group-hover:border-purple-500/50",
    iconColor: "text-purple-400"
  }
];

export function Skills() {
  return (
    <Section id="skills" className="py-24">
      <div className="text-center mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-emerald-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-3"
        >
          Tech Arsenal
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold"
        >
          Core Competencies
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className={`group relative p-8 rounded-3xl bg-card border border-card-border overflow-hidden transition-all duration-300 ${category.borderColor} shadow-xl hover:shadow-2xl hover:-translate-y-1`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${category.color} rounded-bl-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-2xl`} />
            
            <div className="relative z-10">
              <div className={`w-14 h-14 rounded-2xl bg-[#1b2031] flex items-center justify-center mb-8 border border-white/5 ${category.iconColor} shadow-inner`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-6 text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-lg bg-[#141824] border border-white/5 text-sm text-foreground/80 hover:text-white hover:bg-white/10 transition-colors cursor-default shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
