"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, canvas";

/**
 * Desktop-only custom cursor. The ring trails the dot with damping and swells
 * over anything clickable. Never shown on touch or reduced-motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    // Applied from JS so a script failure never leaves the visitor with no
    // cursor at all.
    document.body.classList.add("custom-cursor");

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const trailing = { ...pointer };
    let hovering = false;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      const target = event.target as Element | null;
      hovering = Boolean(target?.closest(INTERACTIVE));
    };

    const render = () => {
      trailing.x += (pointer.x - trailing.x) * 0.16;
      trailing.y += (pointer.y - trailing.y) * 0.16;

      if (dot.current) {
        dot.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }

      if (ring.current) {
        ring.current.style.transform = `translate3d(${trailing.x}px, ${trailing.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1.9 : 1})`;
        ring.current.style.opacity = hovering ? "1" : "0.5";
      }

      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      document.body.classList.remove("custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <div
        ref={ring}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border border-neon transition-[opacity] duration-300"
      />
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_10px_#38e8ff]"
      />
    </div>
  );
}
