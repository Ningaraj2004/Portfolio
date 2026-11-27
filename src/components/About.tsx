import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { aboutText, profile, socials } from "../data/content";
import { Reveal, SectionLabel, TextReveal } from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="bg-paper text-ink"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <SectionLabel index="01" title="About" dark />
        </Reveal>

        <h2 className="mt-8 font-display font-bold uppercase display-tight text-[clamp(2.2rem,6.5vw,6rem)]">
          <TextReveal text="Building with code." />
          <span className="block text-outline-dark">
            <TextReveal text="Exploring intelligence." delay={0.15} />
          </span>
        </h2>

        {/* asymmetric editorial body */}
        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          {/* portrait */}
          <Reveal className="md:col-span-4">
            <figure className="group relative max-w-sm md:sticky md:top-28">
              <div className="overflow-hidden bg-mist">
                <img
                  src="/profile.jpeg"
                  alt="Portrait of Ningaraja G M"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-display text-[11px] uppercase tracking-[0.2em] text-ink/60">
                <span>{profile.name}</span>
                <span>Harihar, IN</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* narrative */}
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="text-2xl font-medium leading-snug md:text-[2rem]">
                Information Science &amp; Engineering graduate — engineering
                reliable backends and intelligent systems with Python.
              </p>
            </Reveal>

            <div className="mt-8 space-y-6 text-base leading-relaxed text-ink/70 md:text-lg">
              {aboutText.map((para, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>

            {/* highlight strip */}
            <Reveal delay={0.1}>
              <dl className="mt-10 grid grid-cols-2 gap-px bg-ink/10 sm:grid-cols-4">
                {[
                  ["B.E.", "Info. Science & Eng."],
                  ["Python", "FastAPI · Django"],
                  ["ML / DL", "Scikit-learn · TensorFlow"],
                  ["Gen AI", "LLMs · Transformers"],
                ].map(([term, detail]) => (
                  <div key={term} className="bg-paper p-4 md:p-5">
                    <dt className="font-display text-sm font-bold uppercase tracking-wide">
                      {term}
                    </dt>
                    <dd className="mt-1 text-xs text-ink/60 md:text-sm">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* profile links */}
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-ink px-5 py-3 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  <Github size={16} aria-hidden />
                  GitHub Profile
                  <ArrowUpRight
                    size={14}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-ink px-5 py-3 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  <Linkedin size={16} aria-hidden />
                  LinkedIn Profile
                  <ArrowUpRight
                    size={14}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
