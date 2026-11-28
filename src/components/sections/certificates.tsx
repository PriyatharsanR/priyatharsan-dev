"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, BookOpen, Trophy, Star, Download } from "lucide-react";
import { Section, SectionHeader, sectionTypography } from "@/components/ui/section";
import { useState, useEffect } from "react";

type CertificateCategory = "Learning and Education" | "Achievements" | "Leadership";

interface Certificate {
  title: string;
  institution: string;
  date: string;
  image: string;
  pdf?: string;
}

const categories: { name: CertificateCategory; icon: React.ElementType; description: string }[] = [
  { name: "Learning and Education", icon: BookOpen, description: "Professional courses and academic qualifications." },
  { name: "Achievements", icon: Trophy, description: "Awards, colors, and special recognitions." },
  { name: "Leadership", icon: Star, description: "Roles and participation in key initiatives." }
];

const certificatesData: Record<CertificateCategory, Certificate[]> = {
  "Learning and Education": [
    {
      title: "Agile Mastery",
      institution: "Participated in a one-day workshop focused on Agile methodologies, teamwork, and project management practices.",
      date: "Completed",
      image: "/Certifications/Learning and Education/Agile Mastery.png",
      pdf: "/Certifications/Learning and Education/Agile Mastery.pdf"
    },
    {
      title: "Google AI Essentials",
      institution: "Google",
      date: "Completed",
      image: "/Certifications/Learning and Education/Google AI Essentials.png",
      pdf: "/Certifications/Learning and Education/Google AI Essentials.pdf"
    },
    {
      title: "Supervised Machine Learning",
      institution: "Stanford / Coursera",
      date: "Completed",
      image: "/Certifications/Learning and Education/Supervised Machine Learning - Regression and Classification.png",
      pdf: "/Certifications/Learning and Education/Supervised Machine Learning - Regression and Classification.pdf"
    },
    {
      title: "AI/ML Engineer - Stage 1",
      institution: "SLIIT UNI Certification",
      date: "Completed",
      image: "/Certifications/Learning and Education/AI_ML Engineer - Stage 1.jpg"
    },
    {
      title: "Diploma Transcript",
      institution: "ESOFT Metro Campus",
      date: "Completed",
      image: "/Certifications/Learning and Education/Diploma in English_Esoft Transcript.png",
      pdf: "/Certifications/Learning and Education/Diploma in English_Esoft Transcript.pdf"
    },
    {
      title: "Git Training",
      institution: "SimpliLearn",
      date: "Completed",
      image: "/Certifications/Learning and Education/Git Training.png",
      pdf: "/Certifications/Learning and Education/Git Training.pdf"
    },
    {
      title: "Introduction to Database and SQL",
      institution: "Great Learning",
      date: "Completed",
      image: "/Certifications/Learning and Education/Introduction to Database and SQL.png",
      pdf: "/Certifications/Learning and Education/Introduction to Database and SQL.pdf"
    },
    {
      title: "Python for Beginners",
      institution: "University of Moratuwa",
      date: "Completed",
      image: "/Certifications/Learning and Education/Python for Beginners.png",
      pdf: "/Certifications/Learning and Education/Python for Beginners.pdf"
    },
    {
      title: "HTML Essential Training",
      institution: "Linkedin Learning",
      date: "Completed",
      image: "/Certifications/Learning and Education/HTML Essential Training.jpg"
    },
    {
      title: "Web Design for Beginners",
      institution: "University of Moratuwa",
      date: "Completed",
      image: "/Certifications/Learning and Education/Web Design for Beginners.png",
      pdf: "/Certifications/Learning and Education/Web Design for Beginners.pdf"
    },
    {
      title: "Build a Free Website with WordPress",
      institution: "Coursera",
      date: "Completed",
      image: "/Certifications/Learning and Education/𝐁𝐮𝐢𝐥𝐝 𝐚 𝐅𝐫𝐞𝐞 𝐖𝐞𝐛𝐬𝐢𝐭𝐞 𝐰𝐢𝐭𝐡 𝐖𝐨𝐫𝐝𝐏𝐫𝐞𝐬𝐬.jpg"
    },
    {
      title: "API Fundamentals",
      institution: "Postman",
      date: "Completed",
      image: "/Certifications/Learning and Education/Postman.jpg"
    }
  ],
  "Achievements": [
    {
      title: "Top 10 Project Showcase - 7th Place",
      institution: "Innorbit Carnival",
      date: "2025",
      image: "/Certifications/Achievements/Top 10 Project Showcase Innorbit Carnival - 7th place.png",
      pdf: "/Certifications/Achievements/Top 10 Project Showcase Innorbit Carnival - 7th place.pdf"
    },

    {
      title: "IEEE Xtreme 19.0",
      institution: "NPKoders Team | IEEE",
      date: "2025",
      image: "/Certifications/Achievements/IEEE_XTREME_19.0_NPKoders.png",
      pdf: "/Certifications/Achievements/IEEE_XTREME_19.0_NPKoders.pdf"
    },

    {
      title: "Anuradhapura Colors 2024",
      institution: "Annual Award Ceremony",
      date: "2024",
      image: "/Certifications/Achievements/Anuradhapura colors 2024.png",
      pdf: "/Certifications/Achievements/Anuradhapura colors 2024.pdf"
    },

    {
      title: "Anuradhapura Colors 2023",
      institution: "Annual Award Ceremony",
      date: "2023",
      image: "/Certifications/Achievements/Anuradhapura colors 2023.png",
      pdf: "/Certifications/Achievements/Anuradhapura colors 2023.pdf"
    },

    {
      title: "IEEE Xtreme 18.0",
      institution: "NPcoders Team | IEEE",
      date: "2024",
      image: "/Certifications/Achievements/IEEE_XTREME_18.0_NPcoders.png",
      pdf: "/Certifications/Achievements/IEEE_XTREME_18.0_NPcoders.pdf"
    },
    
    {
      title: "Bitcode Certificate",
      institution: "BITCODE V5.o Preselection Round Inter University Coding Competition",
      date: "2024",
      image: "/Certifications/Achievements/Bitcode.jpg"
    },
    {
      title: "Inter Faculty Cricket Champion 2024",
      institution: "RUSL",
      date: "2024",
      image: "/Certifications/Achievements/Inter Faculty- Cricket- Champion -2024.png",
      pdf: "/Certifications/Achievements/Inter Faculty- Cricket- Champion -2024.pdf"
    }
  ],
  "Leadership": [
    {
      title: "IEEE Publicity Team Leader",
      institution: "IEEE Student Branch of Rajarata University of Sri Lanka",
      date: "2025",
      image: "/Certifications/Leadership/IEEE Publicity Team leader-2025.png",
      pdf: "/Certifications/Leadership/IEEE Publicity Team leader-2025.pdf"
    },
    
    {
      title: "YSPL Summit Participation",
      institution: "IEEE Student Branch of Rajarata University of Sri Lanka",
      date: "2025",
      image: "/Certifications/Leadership/Priyatharsan-Participated in the YSPL Summit.png",
      pdf: "/Certifications/Leadership/Priyatharsan-Participated in the YSPL Summit.pdf"
    },

    {
      title: "Web Development Team Member",
      institution: "IEEE WIE Student Branch Affinity Group - RUSL",
      date: "2025",
      image: "/Certifications/Leadership/WIE Web development team member.png",
      pdf: "/Certifications/Leadership/WIE Web development team member.pdf"
    },

    {
      title: "RUSL Cricket Team Member",
      institution: "Rajarata University of Sri Lanka",
      date: "2024",
      image: "/Certifications/Leadership/RUSL Cricket Team Member.jpeg"
    },
    {
      title: "Organizing Committee Member",
      institution: "RUSL Xtreme 1.0 Mini Hackathon",
      date: "Completed",
      image: "/Certifications/Leadership/Organizing Committee (OC) Member for the RUSL Xtreme 1.0 Mini Hackathon.jpg"
    },
  ]
};

export function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory | null>(null);
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedCategory || enlargedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedCategory, enlargedImage]);

  return (
    <Section
      id="certificates"
      className="relative md:min-h-[calc(100vh-5.25rem)] md:flex md:flex-col md:justify-center"
    >
      <SectionHeader
        label="Credentials"
        title="Certificates & Awards"
        align="center"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setSelectedCategory(cat.name)}
              className="group cursor-pointer flex flex-col items-center text-center p-6 bg-[#1e2333]/80 backdrop-blur-md border border-white/10 rounded-2xl hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-inner border border-white/5">
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className={`${sectionTypography.cardTitle} font-bold mb-2 tracking-tight group-hover:text-blue-300 transition-colors`}>
                {cat.name}
              </h3>
              <p className={`text-foreground/70 ${sectionTypography.caption} font-medium mb-4`}>
                {cat.description}
              </p>
              <div className="mt-auto inline-flex items-center gap-2 text-base font-semibold text-blue-400">
                View {certificatesData[cat.name].length} items
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={() => setSelectedCategory(null)}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-card border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
            >
              <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">{selectedCategory}</h3>
                  <p className="text-foreground/60 text-sm mt-1">{certificatesData[selectedCategory].length} Credentials</p>
                </div>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-red-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 md:p-8 overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                  {certificatesData[selectedCategory].map((cert, idx) => (
                    <motion.div
                      key={cert.title + idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group flex flex-col h-full bg-[#131722]/80 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                    >
                      {/* Text Content - Flex Grow pushes everything else to bottom */}
                      <div className="p-4 sm:p-6 md:p-8 flex flex-col items-center text-center flex-grow">
                        <div className="text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">
                          {/* Custom jagged star SVG */}
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-blue-400/90 group-hover:text-blue-400">
                            <path d="M12 2l2.4 2.8 3.7-.4 1.3 3.5 3.3 1.8-1.3 3.5.7 3.6-3 2.1-.4 3.7-3.6 1L12 22l-3.1-1.8-3.6-1-.4-3.7-3-2.1.7-3.6-1.3-3.5 3.3-1.8 1.3-3.5 3.7.4L12 2z" />
                          </svg>
                        </div>

                        <h3 className="text-base font-bold mb-3 tracking-tight line-clamp-2">
                          {cert.title}
                        </h3>

                        <p className="text-foreground/60 font-medium text-sm leading-relaxed max-w-[250px]">
                          {cert.institution} | {cert.date}
                        </p>
                      </div>

                      {/* Image & Footer Container */}
                      <div className="mt-auto flex flex-col w-full">
                        {/* Image Box */}
                        <div
                          className="px-4 sm:px-6 pb-4 sm:pb-6 w-full cursor-zoom-in"
                          onClick={() => setEnlargedImage(cert.image)}
                        >
                          <div className="relative block w-full aspect-[4/3] bg-white rounded-xl overflow-hidden p-2 shadow-inner group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-shadow duration-300">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                            />
                          </div>
                        </div>

                        {/* Consistent Height Footer for Button */}
                        <div className="h-[60px] w-full border-t border-blue-500/10 bg-[#0f131d]">
                          {cert.pdf ? (
                            <a
                              href={cert.pdf}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-full flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-blue-400 hover:text-white hover:bg-blue-600/20 transition-colors"
                            >
                              <Download className="w-4 h-4" /> Download PDF
                            </a>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-foreground/30 select-none">
                              No PDF Available
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {enlargedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-zoom-out"
              onClick={() => setEnlargedImage(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center z-10"
            >
              <button
                onClick={() => setEnlargedImage(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={enlargedImage}
                alt="Enlarged Certificate"
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
