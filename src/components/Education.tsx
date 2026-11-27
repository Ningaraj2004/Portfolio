import { GraduationCap } from "lucide-react";
import { education } from "../data/content";
import { Reveal, SectionLabel } from "./Reveal";

export default function Education() {
  return (
    <section id="education" aria-label="Education" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <SectionLabel index="05" title="Education" dark />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display font-bold uppercase display-tight text-[clamp(2.2rem,6.5vw,6rem)]">
            The Foundation.
          </h2>
        </Reveal>

        {/* minimal editorial timeline */}
        <div className="mt-16 grid gap-px border-t-2 border-ink md:mt-24 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-ink/60 md:pt-10">
              {education.period}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-6 md:pt-10">
            <div className="flex items-start gap-5">
              <GraduationCap size={36} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0" />
              <div>
                <h3 className="font-display text-2xl font-bold leading-snug md:text-3xl">
                  {education.institution}
                </h3>
                <p className="mt-3 text-lg text-ink/70">{education.degree}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-2 md:pt-10">
            <div className="md:text-right">
              <p className="font-display text-xs uppercase tracking-[0.25em] text-ink/60">
                CGPA
              </p>
              <p className="mt-2 font-display text-5xl font-bold">{education.cgpa}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
