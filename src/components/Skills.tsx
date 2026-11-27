import { skillCategories } from "../data/content";
import { Reveal, SectionLabel } from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" aria-label="Technical skills" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel index="02" title="Technical Skills" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display font-bold uppercase display-tight text-[clamp(2.2rem,6.5vw,6rem)]">
                The Toolkit.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-sm leading-relaxed text-smoke md:text-base">
              Skills organized exactly as they appear on my resume — grouped by
              domain, from core languages to generative AI fundamentals.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 md:mt-24 md:grid-cols-2">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={0.04 * i}>
              <div className="group h-full bg-ink p-6 transition-colors duration-500 hover:bg-[#0f0f0f] md:p-10">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                    {category.title}
                  </h3>
                  <span className="font-display text-xs text-smoke">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-white/20 px-3 py-1.5 font-display text-xs uppercase tracking-[0.1em] text-paper/80 transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink md:text-[13px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
