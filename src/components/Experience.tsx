import { experience } from "../data/content";
import { Reveal, SectionLabel } from "./Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="Professional experience"
      className="bg-paper text-ink"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <SectionLabel index="03" title="Experience" dark />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display font-bold uppercase display-tight text-[clamp(2.2rem,6.5vw,6rem)]">
            Where I've Worked.
          </h2>
        </Reveal>

        {/* structured two-column composition */}
        <div className="mt-16 grid gap-10 border-t-2 border-ink pt-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-display text-xs uppercase tracking-[0.25em] text-ink/60">
                {experience.period}
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
                {experience.role}
              </h3>
              <p className="mt-2 font-display text-xl uppercase tracking-wide text-ink/70">
                {experience.company}
              </p>
            </Reveal>
          </div>

          <ol className="space-y-8 md:col-span-6 md:col-start-7">
            {experience.responsibilities.map((item, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <li className="flex gap-5 border-b border-ink/10 pb-8">
                  <span className="font-display text-sm font-bold text-ink/40">
                    (0{i + 1})
                  </span>
                  <p className="text-base leading-relaxed text-ink/80 md:text-lg">
                    {item}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
