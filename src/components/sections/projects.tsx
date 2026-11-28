"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Calendar } from "lucide-react";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { useState } from "react";
import { cn } from "@/lib/utils";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.929.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

interface ProjectItem {
  title: string;
  subtitle: string;
  features: string[];
  stack: string[];
  github: string;
}

const projects: ProjectItem[] = [
  {
    title: "SMART AR TRAINER",
    subtitle: "Final Year Project (Group Project – Unified Explorers)",
    features: [
      "Developed a user profile identification model that categorizes users based on fitness level for delivering personalized workout plans.",
      "Developed a real-time pose detection and posture analysis model capable of identifying correct and incorrect exercise postures.",
      "Implemented augmented reality (AR) overlays that provide visual cues highlighting posture errors during workout activities.",
      "Developed a mobile framework that integrates the user identification, pose detection, posture correction, and AR overlay components into a single platform for home workouts.",
      "Evaluated the effectiveness of the system in improving exercise accuracy, enhancing user engagement, and reducing the risk of injury."
    ],
    stack: ["Python", "NumPy", "OpenCV", "Figma", "Draw.io", "MySQL", "Git & GitHub", "Unity (AR)", "Jupyter Notebook", "VS Code"],
    github: "https://github.com/PriyatharsanR/Smart-AR-Trainer",
  },
  {
    title: "SmartFit Trainer – AI-Powered Fitness Assistant",
    subtitle: "Full-Stack + AI Project – Self Learning",
    features: [
      "Built a FastAPI backend with a unified /ask endpoint to process user queries and manage AI responses.",
      "Designed a React-based real-time chat interface for smooth and intuitive user interaction.",
      "Implemented a markdown-based knowledge system, enabling easy updates to fitness content without code changes.",
      "Used MiniLM-L6-v2 embeddings with ChromaDB for efficient semantic search and local vector storage.",
      "Integrated OpenAI LLM to generate structured, user-friendly responses using retrieved contextual data.",
      "Ensured modular architecture with clearly separated frontend and backend for scalability and maintainability."
    ],
    stack: ["React", "Vite", "Axios", "FastAPI", "OpenAI API", "ChromaDB", "HuggingFace MiniLM", "RAG Pipeline"],
    github: "https://github.com/PriyatharsanR/smartfit-trainer",
  },
  {
    title: "Student Performance Prediction Model",
    subtitle: "Jun 2025 – Aug 2025 | Group Project (Unified Explorers)",
    features: [
      "Designed and implemented a neural network model using TensorFlow and Keras to predict students' final exam scores.",
      "Conducted data preprocessing, normalization, and feature engineering using Pandas and NumPy.",
      "Applied Grid Search and Bayesian Optimization to fine-tune hyperparameters and improve model accuracy.",
      "Visualized model performance with accuracy/loss curves and confusion matrix; analyzed feature importance for educational insights."
    ],
    stack: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    github: "https://github.com/PriyatharsanR/student-performance-prediction-model",
  },
  {
    title: "AgriThumb – Agriculture Shop Web App",
    subtitle: "Frontend Project | React.js – Self Learning",
    features: [
      "Implemented category-based product filtering and real-time search to enhance user experience.",
      "Built cart management functionality using React Context API for efficient global state management.",
      "Designed a responsive, clean, and user-friendly UI suitable for multiple device sizes.",
      "Structured the application using modular and reusable components to ensure scalability and maintainability."
    ],
    stack: ["React.js", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/PriyatharsanR/agrithumb-store",
  },
  {
    title: "BookMyFlick – Android Movie Booking App",
    subtitle: "Jul 2025 – Aug 2025 | Group Project (Unified Explorers)",
    features: [
      "Designed and implemented the Theatre Selection Page & Seat Selection Page with SQLite database integration.",
      "Collaborated with a team of 5 members to deliver a smooth, user-friendly movie ticket booking experience."
    ],
    stack: ["Java", "Android SDK", "SQLite", "Android Studio"],
    github: "https://github.com/PriyatharsanR/bookmyflick-android",
  }
];

export function Projects() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const toggleProject = (index: number) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <Section id="projects" className="relative overflow-hidden">
      <SectionHeader
        label="Portfolio"
        title="Technical Projects"
        align="center"
      />

      <div className="flex flex-col border-t border-white/10 relative z-10">
        {projects.map((project, idx) => {
          const isExpanded = expandedProject === idx;
          const numberStr = (idx + 1).toString().padStart(2, '0');
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={cn(
                "flex flex-col border-b border-white/10 transition-colors duration-300 group",
                isExpanded ? "bg-[#13172b]" : "hover:bg-white/[0.025]"
              )}
            >
              {/* Row Header */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-5 cursor-pointer gap-4"
                onClick={() => toggleProject(idx)}
              >
                {/* Left: Number + Title + Tags */}
                <div className="flex flex-row items-start sm:items-center gap-5 min-w-0">
                  {/* Number */}
                  <span className={cn(
                    "text-xl font-bold font-mono flex-shrink-0 w-9 transition-colors",
                    isExpanded ? "text-blue-400" : "text-foreground/30 group-hover:text-blue-400/70"
                  )}>
                    {numberStr}
                  </span>

                  {/* Title + Tags */}
                  <div className="flex flex-col gap-2 min-w-0">
                    <h3 className={`${sectionTypography.cardTitle} font-semibold tracking-tight text-white leading-snug group-hover:text-blue-100 transition-colors`}>
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map(tech => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-[#131722] text-[#818cf8] text-xs font-semibold tracking-wider border border-[#3730a3]/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Code Button + Expand */}
                <div className="flex items-center gap-3 flex-shrink-0 self-start sm:self-auto pl-14 sm:pl-0 w-full sm:w-auto justify-end sm:justify-start">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-transparent border border-white/20 hover:border-blue-500 hover:text-blue-400 hover:bg-blue-900/20 text-white text-sm font-semibold transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" /> Code
                  </a>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? `Collapse ${project.title} details` : `Expand ${project.title} details`}
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center border transition-all flex-shrink-0",
                      isExpanded
                        ? "bg-[#6366f1] border-[#6366f1] text-white"
                        : "border-white/20 text-foreground/40 hover:text-white hover:border-white/40 bg-white/5"
                    )}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-6 pt-1 md:pl-[3.75rem]">
                      {/* Subtitle badge */}
                      <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1e2440] border border-blue-900/40 text-blue-300 ${sectionTypography.caption} font-medium mb-5`}>
                        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                        {project.subtitle}
                      </div>

                      {/* Bullet features */}
                      <ul className="space-y-3">
                        {project.features.map((feature, i) => (
                          <li key={i} className={`flex gap-3 text-foreground/70 leading-relaxed ${sectionTypography.body}`}>
                            <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#6366f1] flex-shrink-0 shadow-[0_0_6px_rgba(99,102,241,0.7)]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
