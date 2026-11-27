import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile, socials } from "../data/content";
import { Reveal, SectionLabel, TextReveal } from "./Reveal";

export default function Contact() {
  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: MapPin, label: "Location", value: profile.location, href: undefined },
    { icon: Github, label: "GitHub", value: "github.com/Ningaraj2004", href: socials.github },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/ningaraja-g-m", href: socials.linkedin },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden bg-ink text-paper"
    >
      {/* faint grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <Reveal>
          <SectionLabel index="07" title="Contact" />
        </Reveal>

        <h2 className="mt-10 font-display font-bold uppercase display-tight text-[clamp(2.6rem,9vw,9rem)]">
          <TextReveal text="Let's build" />
          <span className="block text-outline">
            <TextReveal text="something meaningful." delay={0.15} />
          </span>
        </h2>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-smoke md:text-xl">
            I'm open to backend, machine learning and generative AI
            opportunities. If my work resonates with you, my inbox is always
            open — I'll get back to you as soon as I can.
          </p>
        </Reveal>

        {/* CTAs */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 bg-paper px-7 py-4 font-display text-sm uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-smoke"
            >
              <Mail size={16} aria-hidden />
              Email Me
              <ArrowUpRight
                size={14}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={`tel:${profile.phoneHref}`}
              className="group inline-flex items-center gap-2 border border-white/40 px-7 py-4 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-paper hover:text-ink"
            >
              <Phone size={16} aria-hidden />
              Call Me
              <ArrowUpRight
                size={14}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>

        {/* contact detail table */}
        <Reveal delay={0.2}>
          <dl className="mt-16 border-t border-white/15 md:mt-24">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="group flex items-center justify-between gap-6 border-b border-white/15 py-5 transition-colors duration-300 hover:bg-white/5"
              >
                <dt className="flex items-center gap-4 font-display text-xs uppercase tracking-[0.25em] text-smoke md:w-56">
                  <Icon size={16} aria-hidden />
                  {label}
                </dt>
                <dd className="flex-1 text-right font-display text-base md:text-xl">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 link-sweep"
                    >
                      {value}
                      <ArrowUpRight
                        size={16}
                        aria-hidden
                        className="text-smoke transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper"
                      />
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-12 text-center font-display text-xs uppercase tracking-[0.3em] text-smoke">
            — Available for opportunities —
          </p>
        </Reveal>
      </div>
    </section>
  );
}
