import { projects } from "../data/content";
import ProjectCard from "./ProjectCard";
import { Reveal, SectionLabel } from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" aria-label="Selected projects" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel index="04" title="Selected Projects" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display font-bold uppercase display-tight text-[clamp(2.2rem,6.5vw,6rem)]">
                Selected Works.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-sm leading-relaxed text-smoke md:text-base">
              Three case studies — each designed, engineered, tested and shipped
              independently. Every repository and live demo opens in a new tab.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed alternating case studies */}
      <div className="space-y-px">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
