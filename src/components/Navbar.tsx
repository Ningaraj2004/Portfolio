import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X, FileDown } from "lucide-react";
import { navLinks, resumeFile, socials } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

const sectionIds = navLinks.map((l) => l.href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 md:py-5"
      >
        {/* Logo */}
        <a
          href="#home"
          className="font-display font-bold text-sm md:text-base tracking-[0.15em] uppercase link-sweep"
        >
          Ningaraja&nbsp;G&nbsp;M<span className="text-smoke ml-1">®</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`font-display text-[13px] uppercase tracking-[0.14em] transition-colors duration-300 link-sweep ${
                    isActive ? "text-paper" : "text-smoke hover:text-paper"
                  }`}
                >
                  {isActive && <span className="text-paper">•&nbsp;</span>}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile of Ningaraja G M"
            className="hidden sm:inline-flex text-smoke transition-colors hover:text-paper"
          >
            <Github size={18} aria-hidden />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile of Ningaraja G M"
            className="hidden sm:inline-flex text-smoke transition-colors hover:text-paper"
          >
            <Linkedin size={18} aria-hidden />
          </a>
          <a
            href={resumeFile}
            download="Ningaraja_GM_Resume.pdf"
            className="inline-flex items-center gap-2 border border-white/40 bg-paper px-3 py-2 font-display text-[11px] md:text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-transparent hover:text-paper md:px-4"
          >
            <FileDown size={14} aria-hidden />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex text-paper lg:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile navigation — rendered outside <header> so the header's
          backdrop-filter never becomes the containing block for this
          fixed overlay (which would clip it to the header strip). */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 pt-20 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <ul className="space-y-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="font-display text-xs text-smoke">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl font-bold uppercase display-tight text-paper transition-colors group-active:text-smoke">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-10 flex items-center gap-6 text-smoke"
            >
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="transition-colors hover:text-paper"
              >
                <Github size={22} aria-hidden />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="transition-colors hover:text-paper"
              >
                <Linkedin size={22} aria-hidden />
              </a>
              <span className="h-px flex-1 bg-white/15" />
              <span className="font-display text-xs uppercase tracking-widest">
                Harihar, India
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
