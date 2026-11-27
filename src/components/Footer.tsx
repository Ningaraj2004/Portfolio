import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile, resumeFile, socials } from "../data/content";

export default function Footer() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  // Keep the copyright year current even in a long-lived tab
  useEffect(() => {
    const id = window.setInterval(
      () => setYear(new Date().getFullYear()),
      60_000
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-12 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* identity */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold uppercase tracking-[0.12em]">
              {profile.name}
            </p>
            <p className="mt-2 text-sm text-smoke">
              Python Developer | Backend Development | AI/ML
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Ningaraja G M"
                className="text-smoke transition-colors hover:text-paper"
              >
                <Github size={20} aria-hidden />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Ningaraja G M"
                className="text-smoke transition-colors hover:text-paper"
              >
                <Linkedin size={20} aria-hidden />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                className="text-smoke transition-colors hover:text-paper"
              >
                <Mail size={20} aria-hidden />
              </a>
            </div>
          </div>

          {/* quick nav */}
          <nav aria-label="Footer" className="md:col-span-4">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-smoke">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-display text-sm uppercase tracking-[0.1em] text-paper/80 transition-colors hover:text-paper link-sweep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* meta */}
          <div className="md:col-span-3 md:text-right">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-smoke">
              Essentials
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={resumeFile}
                  download="Ningaraja_GM_Resume.pdf"
                  className="font-display text-sm uppercase tracking-[0.1em] text-paper/80 transition-colors hover:text-paper link-sweep"
                >
                  Download Resume
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm text-smoke transition-colors hover:text-paper"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="text-sm text-smoke transition-colors hover:text-paper"
                >
                  {profile.phone}
                </a>
              </li>
            </ul>
            <a
              href="#home"
              aria-label="Back to top"
              className="mt-6 inline-flex items-center gap-2 border border-white/30 px-4 py-2 font-display text-xs uppercase tracking-[0.15em] transition-colors hover:bg-paper hover:text-ink"
            >
              <ArrowUp size={14} aria-hidden />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-smoke">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-display text-xs uppercase tracking-[0.2em] text-smoke">
            Designed &amp; built with intent
          </p>
        </div>
      </div>
    </footer>
  );
}
