import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "../data/content";
import { Reveal } from "./Reveal";
import { BitcoinMockup, EventflowMockup, JourneyMockup } from "./ProjectMockups";

function Mockup({ kind }: { kind: Project["mockup"] }) {
  switch (kind) {
    case "bitcoin":
      return <BitcoinMockup />;
    case "eventflow":
      return <EventflowMockup />;
    case "journey":
      return <JourneyMockup />;
  }
}

export default function ProjectCard({ project }: { project: Project }) {
  const dark = project.theme === "dark";

  return (
    <article
      aria-label={`Project ${project.number}: ${project.title}`}
      className={`grid md:grid-cols-2 ${dark ? "bg-ink text-paper" : "bg-paper text-ink"}`}
    >
      {/* visual preview — fills half the card, full-bleed */}
      <Reveal
        className={`group relative min-h-[280px] overflow-hidden md:min-h-[560px] ${
          dark ? "" : ""
        }`}
      >
        <div
          className={`flex h-full items-center justify-center p-6 md:p-10 ${
            dark ? "bg-ink" : "bg-mist"
          }`}
        >
          <div className="w-full transition-transform duration-700 group-hover:scale-[1.02]">
            <Mockup kind={project.mockup} />
          </div>
        </div>
        {/* oversized ghost number over the visual */}
        <span
          aria-hidden
          className={`pointer-events-none absolute right-4 top-4 font-display font-bold text-[clamp(4rem,9vw,9rem)] leading-none ${
            dark ? "text-white/10" : "text-ink/10"
          }`}
        >
          {project.number}
        </span>
      </Reveal>

      {/* case-study details */}
      <Reveal>
        <div
          className={`flex h-full flex-col justify-between gap-8 p-6 md:p-12 ${
            dark ? "bg-ink" : "bg-paper"
          }`}
        >
          <div>
            <div
              className={`flex items-center gap-4 font-display text-xs uppercase tracking-[0.25em] ${
                dark ? "text-smoke" : "text-ink/60"
              }`}
            >
              <span>Project {project.number}</span>
              <span aria-hidden className="h-px w-10 bg-current opacity-40" />
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">
              {project.title}
            </h3>

            <p
              className={`mt-5 max-w-xl text-base leading-relaxed md:text-lg ${
                dark ? "text-smoke" : "text-ink/70"
              }`}
            >
              {project.description}
            </p>

            {/* tech metadata */}
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className={`border px-3 py-1.5 font-display text-xs uppercase tracking-[0.1em] ${
                    dark
                      ? "border-white/25 text-paper/80"
                      : "border-ink/25 text-ink/80"
                  }`}
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* achievements */}
            <h4
              className={`mt-8 font-display text-xs uppercase tracking-[0.25em] ${
                dark ? "text-smoke" : "text-ink/60"
              }`}
            >
              Key Achievements
            </h4>
            <ul
              className={`mt-4 space-y-3 text-sm leading-relaxed md:text-base ${
                dark ? "text-paper/85" : "text-ink/80"
              }`}
            >
              {project.achievements.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    aria-hidden
                    className={`mt-[0.55em] h-px w-4 shrink-0 ${
                      dark ? "bg-white/40" : "bg-ink/40"
                    }`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* actions */}
          <div className="flex flex-wrap gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-2 px-6 py-3.5 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-300 ${
                dark
                  ? "bg-paper text-ink hover:bg-smoke"
                  : "bg-ink text-paper hover:bg-ink/80"
              }`}
            >
              <Github size={16} aria-hidden />
              View GitHub Repository
              <ArrowUpRight
                size={14}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-2 border px-6 py-3.5 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-300 ${
                  dark
                    ? "border-white/40 text-paper hover:bg-paper hover:text-ink"
                    : "border-ink text-ink hover:bg-ink hover:text-paper"
                }`}
              >
                <ExternalLink size={16} aria-hidden />
                Live Demo
                <ArrowUpRight
                  size={14}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </article>
  );
}
