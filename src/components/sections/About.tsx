import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { education, metrics, profile } from "@/data/profile";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Agents are easy to demo.{" "}
          <span className="text-gradient">Keeping them running is the job.</span>
        </>
      }
    >
      <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-muted">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 border-l-2 border-neon/50 pl-6 text-lg leading-relaxed text-ink balance">
              {profile.positioning}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-10 grid gap-x-8 gap-y-5 font-mono text-sm sm:grid-cols-2">
              <div>
                <dt className="text-faint">Based in</dt>
                <dd className="mt-1 text-ink">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-faint">Currently</dt>
                <dd className="mt-1 text-ink">
                  Software Engineering Analyst, The Cigna Group
                </dd>
              </div>
              <div>
                <dt className="text-faint">Education</dt>
                <dd className="mt-1 text-ink">{education.school}</dd>
                <dd className="text-faint">
                  {education.degree} · {education.period}
                </dd>
              </div>
              <div>
                <dt className="text-faint">Focus</dt>
                <dd className="mt-1 text-ink">
                  Agentic AI, RAG, AWS serverless
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {metrics.map((metric, i) => (
            <Reveal as="li" key={metric.label} delay={0.08 * i}>
              <div className="glass h-full p-6">
                <p className="font-display text-[clamp(2.2rem,5vw,3.1rem)] font-bold leading-none tracking-[-0.03em] text-ink">
                  <Counter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </p>
                <p className="mt-3 font-medium text-ink">{metric.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-faint">
                  {metric.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
