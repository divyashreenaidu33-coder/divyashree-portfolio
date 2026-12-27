"use client";

import { useEffect, useState } from "react";
import { navSections, profile } from "@/data/profile";
import { scrollToSection } from "@/lib/lenis";

export function Nav() {
  const [active, setActive] = useState(navSections[0].id);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Whichever section owns the most screen wins, so short sections do not
        // flicker the indicator as they pass.
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (best) setActive(best.target.id);
      },
      { threshold: [0.15, 0.4, 0.7], rootMargin: "-25% 0px -35% 0px" },
    );

    for (const section of navSections) {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    }

    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-void/70 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="font-display text-sm font-bold tracking-[0.2em] text-ink transition-colors hover:text-neon"
          >
            DS
            <span className="sr-only"> — back to top</span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navSections.slice(1).map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={`font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active === section.id
                    ? "text-neon"
                    : "text-faint hover:text-ink"
                }`}
                aria-current={active === section.id ? "true" : undefined}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <a
            href={`mailto:${profile.links.email}`}
            className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:border-neon/60 hover:bg-neon/10"
          >
            Hire me
          </a>
        </div>
      </header>

      {/* Progress rail: one dot per section, desktop only. */}
      <nav
        aria-label="Section progress"
        className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
      >
        {navSections.map((section) => {
          const isActive = active === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className="group flex items-center gap-3"
              aria-label={`Go to ${section.label}`}
              aria-current={isActive ? "true" : undefined}
            >
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {section.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-400 ${
                  isActive
                    ? "h-6 w-1.5 bg-neon shadow-[0_0_14px_#38e8ff]"
                    : "h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
