"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { Mail, CheckCircle, Loader2, AlertCircle, Share2 } from "lucide-react";
import { useState } from "react";

function LinkedinIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
}

function GithubIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.929.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>;
}

function FacebookIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>;
}

const socialLinks = [
  {
    name: "LinkedIn",
    href: "http://www.linkedin.com/in/priyatharsanraku",
    icon: LinkedinIcon,
    hoverClass: "hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/10",
  },
  {
    name: "GitHub",
    href: "https://github.com/PriyatharsanR",
    icon: GithubIcon,
    hoverClass: "hover:text-white hover:border-white/30 hover:bg-white/10",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/Priyatharsan.R",
    icon: FacebookIcon,
    hoverClass: "hover:text-[#1877F2] hover:border-[#1877F2]/40 hover:bg-[#1877F2]/10",
  },
] as const;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/priyatharsanraku@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            label="Connect"
            title={
              <>
                Ready to build <br /> something impactful?
              </>
            }
            description="Open to collaboration, learning opportunities, and software engineering discussions."
            accent="emerald"
          />

          <div className="space-y-4">
            <div className="flex items-center gap-4 sm:gap-6 border border-card-border p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-card shadow-sm hover:border-blue-500/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-[#1b2031] flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shadow-inner border border-white/5">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-mono text-foreground/50 font-bold tracking-widest uppercase mb-1">Email</p>
                <a href="mailto:priyatharsanraku@gmail.com" className="text-base font-semibold group-hover:text-blue-400 transition-colors break-words">
                  priyatharsanraku@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 border border-card-border p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-card shadow-sm hover:border-emerald-500/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-[#1b2031] flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shadow-inner border border-white/5 shrink-0">
                <Share2 className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-mono text-foreground/50 font-bold tracking-widest uppercase mb-3">Social</p>
                <div className="flex flex-wrap items-center gap-3">
                  {socialLinks.map(({ name, href, icon: Icon, hoverClass }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground/70 transition-all hover:scale-105 active:scale-95 ${hoverClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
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
          {status === "success" ? (
            <div className="h-full flex flex-col items-center justify-center gap-6 p-10 rounded-3xl bg-card border border-emerald-500/30 shadow-2xl text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Message Sent!</h3>
              <p className="text-foreground/70 text-sm leading-relaxed max-w-sm">
                Thanks for reaching out! I'll get back to you as soon as possible.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 px-8 py-3 rounded-xl border border-white/10 text-sm font-semibold text-foreground/70 hover:text-white hover:border-white/30 transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 md:p-10 rounded-3xl bg-card border border-card-border flex flex-col gap-8 shadow-2xl relative overflow-hidden"
            >
              {/* Hidden FormSubmit config fields */}
              <input type="hidden" name="_subject" value="New message from Portfolio Contact Form" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" />

              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent pointer-events-none" />

              <div className="flex flex-col gap-3 relative z-10">
                <label htmlFor="name" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-card-border pb-4 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors text-sm"
                />
              </div>

              <div className="flex flex-col gap-3 relative z-10">
                <label htmlFor="email" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-b border-card-border pb-4 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors text-sm"
                />
              </div>

              <div className="flex flex-col gap-3 relative z-10">
                <label htmlFor="message" className="text-xs font-mono text-foreground/50 uppercase tracking-widest font-bold ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Let's build something together..."
                  rows={4}
                  className="w-full bg-transparent border-b border-card-border py-2 px-1 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-blue-400 transition-colors resize-none text-sm"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm relative z-10">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  Something went wrong. Please try again or email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 w-full py-5 rounded-2xl bg-blue-500 text-white font-bold tracking-wide flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors shadow-[0_10px_20px_rgba(59,130,246,0.3)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> SENDING...
                  </>
                ) : (
                  "SEND MESSAGE"
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}
