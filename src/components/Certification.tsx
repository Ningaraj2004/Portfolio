import { Award } from "lucide-react";
import { certification } from "../data/content";
import { Reveal, SectionLabel } from "./Reveal";

export default function Certification() {
  return (
    <section aria-label="Certification" className="border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionLabel index="06" title="Certification" />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-col gap-6 border-l-2 border-paper pl-6 md:flex-row md:items-center md:justify-between md:pl-10">
            <div className="flex items-start gap-5">
              <Award size={32} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-smoke" />
              <div>
                <h3 className="max-w-3xl font-display text-xl font-bold leading-snug md:text-3xl">
                  {certification.title}
                </h3>
                <p className="mt-2 font-display text-sm uppercase tracking-[0.2em] text-smoke">
                  {certification.platform}
                </p>
              </div>
            </div>
            <span className="font-display text-xs uppercase tracking-[0.3em] text-smoke">
              Verified Credential
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
