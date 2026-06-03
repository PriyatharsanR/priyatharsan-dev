"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.929.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const projects = [
  {
    title: "SMART AR TRAINER",
    description: "An augmented reality-based fitness training framework designed to provide real-time posture correction and personalized workout feedback for home exercise activities.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
    stack: ["AR", "Fitness Tech"],
    github: "https://github.com/PriyatharsanR/SmartARTrainer",
    live: "#"
  },
  {
    title: "Student Performance Prediction Model",
    description: "A machine learning project developed to predict student academic performance using predictive analytics and data modeling.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    stack: ["Machine Learning", "Data Analysis"],
    github: "https://github.com/PriyatharsanR/student-performance-prediction-model",
    live: "#"
  },
  {
    title: "BookMyFlick – Android Mobile App",
    description: "An Android mobile application developed for movie ticket booking and cinema management.",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
    stack: ["Android", "Java/Kotlin"],
    github: "https://github.com/PriyatharsanR/bookmyflick-android",
    live: "#"
  },
  {
    title: "SmartFitTrainer – AI Chatbot",
    description: "An AI-powered fitness chatbot designed to provide fitness guidance and interactive support.",
    image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=800&auto=format&fit=crop",
    stack: ["AI", "Chatbot"],
    github: "https://github.com/PriyatharsanR/smartfit-trainer",
    live: "#"
  },
  {
    title: "NP Fitness Training – Website",
    description: "A fitness training website developed for NP Fitness Training.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    stack: ["Web Design", "Fitness"],
    github: "https://github.com/PriyatharsanR/website-for-NP-Fitness-training",
    live: "#"
  }
];

export function Projects() {
  return (
    <Section id="projects" className="py-24 relative">
      <div className="flex items-center justify-between mb-16">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-blue-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-3">
            PORTFOLIO
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Selected Projects</h2>
        </motion.div>
        <motion.a 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          href="#projects" 
          className="hidden md:flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-white transition-colors group"
        >
          Explore all projects <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </motion.a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="group relative flex flex-col rounded-3xl bg-[#131722]/80 backdrop-blur-sm border border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)] focus-within:-translate-y-2 focus-within:shadow-[0_20px_40px_rgba(59,130,246,0.15)]"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map(tech => (
                  <span key={tech} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-wider font-semibold text-foreground/80 transition-colors group-hover:border-white/20">
                    {tech}
                  </span>
                ))}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <a href={project.live} className="flex items-center gap-1.5 text-xs font-semibold hover:text-blue-400 transition-colors">
                  Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a href={project.github} className="flex items-center gap-1.5 text-xs font-semibold hover:text-emerald-400 transition-colors text-foreground/60">
                  <GithubIcon className="w-3.5 h-3.5" /> Repo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
