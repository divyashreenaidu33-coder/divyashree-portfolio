import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36 lg:px-16"
    >
      <div className="mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="eyebrow mb-6 justify-center">Contact</p>
          <h2 className="font-display text-[clamp(2.1rem,6.5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] balance">
            Let&rsquo;s build something that{" "}
            <span className="text-gradient">holds up</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-muted balance">
            {profile.positioning}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.links.email}`}
              className="group relative overflow-hidden rounded-full bg-ink px-8 py-4 font-medium text-void transition-transform duration-300 hover:scale-[1.04]"
            >
              <span className="relative z-10">Email me</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-neon via-violet to-rose transition-transform duration-500 group-hover:translate-x-0" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-white/15 px-8 py-4 font-medium transition-all duration-300 hover:border-neon/60 hover:bg-neon/10"
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          <p className="mt-8 font-mono text-sm text-faint">
            {profile.links.email}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
