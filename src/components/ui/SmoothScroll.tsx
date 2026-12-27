"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/lenis";
import { scrollSignal } from "@/lib/signals";

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced motion still needs scroll progress for the scene, just without
    // the inertia. A plain listener covers it.
    if (reduced) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollSignal.progress = max > 0 ? window.scrollY / max : 0;
        scrollSignal.velocity = 0;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    let frame = 0;
    let lenis: import("lenis").default | null = null;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        smoothWheel: true,
      });

      setLenis(lenis);

      lenis.on("scroll", ({ progress, velocity }) => {
        scrollSignal.progress = progress;
        scrollSignal.velocity = velocity;
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
