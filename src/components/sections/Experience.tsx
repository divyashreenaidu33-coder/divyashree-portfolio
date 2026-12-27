import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          From payroll batches to{" "}
          <span className="text-gradient">autonomous agents</span>
        </>
      }
    >
      <ol className="relative ml-1 space-y-5 border-l border-white/10 pl-7 sm:ml-3 sm:pl-12">
        {/* The light beam running down the timeline */}
        <span
          aria-hidden="true"
          className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-neon via-violet to-transparent opacity-70"
        />

        {experience.map((role, i) => (
          <Reveal as="li" key={`${role.company}-${role.title}`} delay={0.06 * i}>
            <span
              aria-hidden="true"
              className="absolute -left-[7px] mt-8 h-3.5 w-3.5 rounded-full border-2 border-void bg-neon"
              style={{
                boxShadow: role.current ? "0 0 20px #38e8ff" : undefined,
                background: role.current ? "#38e8ff" : "#5c6884",
              }}
            />

            <article className="glass p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-neon">{role.company}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                    {role.period}
                  </p>
                  <p className="mt-1 font-mono text-xs text-faint">
                    {role.location}
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-relaxed text-muted">{role.summary}</p>

              <ul className="mt-6 space-y-3">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative pl-6 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-violet"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-2">
                {role.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
