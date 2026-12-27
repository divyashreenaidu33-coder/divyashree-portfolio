import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { certifications } from "@/data/profile";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={
        <>
          Verified on <span className="text-gradient">AWS</span>
        </>
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal as="li" key={cert.name} delay={0.1 * i}>
            <article className="glass group relative h-full overflow-hidden p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent opacity-70"
              />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber/30 bg-amber/10">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-amber"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.2 13.8 7 22l5-2.6L17 22l-1.2-8.2" />
                </svg>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">
                {cert.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-faint">
                {cert.issuer}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {cert.blurb}
              </p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
