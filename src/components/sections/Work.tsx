import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/profile";

export function Work() {
  return (
    <Section
      id="work"
      eyebrow="Signature work"
      title={
        <>
          Systems that <span className="text-gradient">shipped</span>
        </>
      }
      intro="Four builds that carry real traffic and real consequences — agentic operations tooling, retrieval pipelines, and the serverless plumbing beneath them."
    >
      <ul className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.id} delay={0.08 * i}>
            <article className="glass group relative h-full overflow-hidden p-8">
              {/* Accent bloom that wakes up on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
                style={{ background: project.accent }}
              />

              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">
                {project.kicker}
              </p>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                {project.name}
              </h3>

              <p
                className="mt-4 font-display text-lg font-medium leading-snug balance"
                style={{ color: project.accent }}
              >
                {project.outcome}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
