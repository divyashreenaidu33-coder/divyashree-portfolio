import { profile } from "@/data/profile";

/** Entrance animation applied inline so the hero needs no client JS to move. */
const rise = (delay: number) => ({
  animation: "rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
  animationDelay: `${delay}s`,
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center px-6 pb-24 pt-32 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
          style={rise(0.05)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            Open to opportunities
          </span>
        </div>

        <p
          className="eyebrow mb-6"
          style={rise(0.12)}
        >
          {profile.role} · {profile.location}
        </p>

        <h1
          className="font-display text-[clamp(2.75rem,10vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.03em]"
          style={rise(0.2)}
        >
          {profile.name}
        </h1>

        <p
          className="text-gradient mt-6 max-w-4xl font-display text-[clamp(1.35rem,4.2vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] balance"
          style={rise(0.32)}
        >
          {profile.headline}
        </p>

        <p
          className="mt-7 max-w-2xl text-[clamp(1rem,1.6vw,1.15rem)] leading-relaxed text-muted balance"
          style={rise(0.44)}
        >
          {profile.subheadline}
        </p>

        <div
          className="mt-11 flex flex-wrap items-center gap-4"
          style={rise(0.56)}
        >
          <a
            href="#work"
            className="group relative overflow-hidden rounded-full bg-ink px-7 py-3.5 font-medium text-void transition-transform duration-300 hover:scale-[1.04]"
          >
            <span className="relative z-10">See the work</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-neon via-violet to-rose transition-transform duration-500 group-hover:translate-x-0" />
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-ink transition-all duration-300 hover:border-neon/60 hover:bg-neon/10"
          >
            Get in touch
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="px-2 py-3.5 font-mono text-sm text-faint transition-colors duration-300 hover:text-neon"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
        style={rise(0.8)}
        aria-hidden="true"
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-faint">
          Scroll
        </span>
        <span className="h-14 w-px overflow-hidden bg-white/10">
          <span className="animate-scan block h-6 w-px bg-gradient-to-b from-transparent via-neon to-transparent" />
        </span>
      </div>
    </section>
  );
}
