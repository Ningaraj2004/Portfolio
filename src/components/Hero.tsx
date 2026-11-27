import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { profile, resumeFile, socials } from "../data/content";
import { TextReveal } from "./Reveal";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();

  const roles = ["PYTHON DEVELOPER", "BACKEND DEVELOPMENT", "AI / MACHINE LEARNING"];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink pt-28 md:pt-32"
    >
      {/* faint grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 md:px-10">
        {/* eyebrow row */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5"
        >
          <p className="font-display text-xs uppercase tracking-[0.3em] text-smoke">
            Portfolio — 2026
          </p>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-smoke">
            {profile.location}
          </p>
        </motion.div>

        {/* oversized name */}
        <h1 className="mt-8 font-display font-bold uppercase display-tight md:mt-12">
          <span className="block text-[clamp(3rem,12.5vw,11.5rem)]">
            <TextReveal text="NINGARAJA" delay={0.2} />
          </span>
          <span className="block text-[clamp(3rem,12.5vw,11.5rem)] text-outline md:pl-[8vw]">
            <TextReveal text="G M." delay={0.5} />
          </span>
        </h1>

        {/* roles + intro — asymmetric two-column composition */}
        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <motion.ul
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: easeOut }}
            className="space-y-2 md:col-span-5"
          >
            {roles.map((role, i) => (
              <li
                key={role}
                className="flex items-baseline gap-4 border-b border-white/10 pb-2 font-display text-lg uppercase tracking-[0.12em] md:text-xl"
              >
                <span className="text-xs text-smoke">0{i + 1}</span>
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: easeOut }}
            className="flex flex-col gap-8 md:col-span-4 md:col-start-8"
          >
            <p className="max-w-md text-base leading-relaxed text-smoke md:text-lg">
              {profile.tagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-paper px-6 py-3.5 font-display text-sm uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-smoke"
              >
                Explore My Work
                <ArrowDownRight
                  size={16}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={resumeFile}
                download="Ningaraja_GM_Resume.pdf"
                className="group inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 font-display text-sm uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
              >
                <FileDown size={16} aria-hidden />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* social rail */}
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex items-center gap-5 md:col-span-2 md:flex-col md:items-end md:justify-start md:col-start-12"
          >
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile of Ningaraja G M"
              className="text-smoke transition-all duration-300 hover:-translate-y-0.5 hover:text-paper"
            >
              <Github size={22} aria-hidden />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile of Ningaraja G M"
              className="text-smoke transition-all duration-300 hover:-translate-y-0.5 hover:text-paper"
            >
              <Linkedin size={22} aria-hidden />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Ningaraja G M"
              className="text-smoke transition-all duration-300 hover:-translate-y-0.5 hover:text-paper"
            >
              <Mail size={22} aria-hidden />
            </a>
          </motion.div>
        </div>
      </div>

      {/* bottom role ticker */}
      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="relative mt-14 overflow-hidden border-t border-white/15 py-5"
        aria-hidden
      >
        <div className="flex w-max animate-marquee gap-0">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {[...roles, "OPEN TO OPPORTUNITIES"].map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center font-display text-sm uppercase tracking-[0.3em] text-smoke"
                >
                  <span className="px-8">{item}</span>
                  <span className="text-paper/40">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
