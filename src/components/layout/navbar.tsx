"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tighter">
          PRIYATHARSAN<span className="text-primary">.DEV</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link href="#journey" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#experience" className="hover:text-primary transition-colors">
            Experience
          </Link>
          <Link href="#education" className="hover:text-primary transition-colors">
            Education
          </Link>
          <Link href="#work" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="#certificates" className="hover:text-primary transition-colors">
            Certificates
          </Link>
          <Link href="#contact" className="hover:text-primary transition-colors">
            Contact
          </Link>
          <Link
            href="#contact"
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-blue-600 transition-colors"
          >
            Hire me
          </Link>
        </nav>
      </div>
    </header>
  );
}
