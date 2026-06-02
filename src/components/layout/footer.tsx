import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 py-8 mt-12 w-full">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <Link href="/" className="font-bold text-xl tracking-tighter">
            PRIYATHARSAN<span className="text-primary">.DEV</span>
          </Link>
          <p className="text-sm text-foreground/50 mt-1">
            © {new Date().getFullYear()} Rakunathan Priyatharsan. Crafted with precision and focus.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm text-foreground/60">
          <Link href="https://github.com" target="_blank" className="hover:text-primary transition-colors">
            Github
          </Link>
          <Link href="https://linkedin.com" target="_blank" className="hover:text-primary transition-colors">
            LinkedIn
          </Link>
          <Link href="https://twitter.com" target="_blank" className="hover:text-primary transition-colors">
            Twitter
          </Link>
          <a href="mailto:priyatharsanraku@gmail.com" className="hover:text-primary transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
