"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Mail } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.929.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Contact() {
  return (
    <Section id="contact" className="py-24 mb-12">
      <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-emerald-400 font-mono text-sm tracking-widest uppercase font-semibold block mb-4">
            CONNECT
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            Ready to build <br /> something impactful?
          </h2>
          <p className="text-foreground/70 text-lg mb-12 leading-relaxed max-w-md">
            Open to collaboration, learning opportunities, and software engineering discussions.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-6 border border-card-border p-6 rounded-3xl bg-card shadow-sm hover:border-blue-500/50 transition-colors group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#1b2031] flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shadow-inner border border-white/5">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono text-foreground/50 font-bold tracking-widest uppercase mb-1">Email</p>
                <a href="mailto:priyatharsanraku@gmail.com" className="text-lg font-semibold group-hover:text-blue-400 transition-colors break-all">
                  priyatharsanraku@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 border border-card-border p-6 rounded-3xl bg-card shadow-sm hover:border-emerald-500/50 transition-colors group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#1b2031] flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shadow-inner border border-white/5">
                <LinkedinIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono text-foreground/50 font-bold tracking-widest uppercase mb-1">Social</p>
                <div className="flex gap-4">
                  <a href="http://www.linkedin.com/in/priyatharsanraku" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold group-hover:text-emerald-400 transition-colors">LinkedIn</a>
                  <span className="text-white/20">/</span>
                  <a href="https://github.com/PriyatharsanR" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold group-hover:text-emerald-400 transition-colors">Github</a>
                  <span className="text-white/20">/</span>
                  <a href="https://www.facebook.com/Priyatharsan.R" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold group-hover:text-emerald-400 transition-colors">Facebook</a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="p-8 md:p-10 rounded-3xl bg-card border border-card-border flex flex-col gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent pointer-events-none" />
            
            <div className="flex flex-col gap-3 relative z-10">
              <label htmlFor="name" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Full Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                className="w-full bg-transparent border-b border-card-border pb-4 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors text-lg"
              />
            </div>
            
            <div className="flex flex-col gap-3 relative z-10">
              <label htmlFor="email" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                className="w-full bg-transparent border-b border-card-border pb-4 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors text-lg"
              />
            </div>
            
            <div className="flex flex-col gap-3 relative z-10">
              <label htmlFor="message" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Message</label>
              <textarea 
                id="message" 
                placeholder="Let's build something together..." 
                rows={4}
                className="w-full bg-transparent border-b border-card-border py-2 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors resize-none text-lg"
              />
            </div>

            <button 
              type="button" 
              className="mt-6 w-full py-5 rounded-2xl bg-blue-500 text-white font-bold tracking-wide flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors shadow-[0_10px_20px_rgba(59,130,246,0.3)] active:scale-[0.98] active:shadow-sm"
            >
              SEND MESSAGE
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
