/**
 * The always-on CSS background. It carries the whole visual identity on its own
 * so the page is beautiful before any WebGL loads, on machines that refuse it,
 * and for anyone who has asked for reduced motion.
 */
export function CssBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void"
    >
      <div
        className="animate-drift absolute -left-[15%] -top-[20%] h-[80vmax] w-[80vmax] rounded-full opacity-65 blur-[130px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(56,232,255,0.42), rgba(56,232,255,0) 65%)",
        }}
      />
      <div
        className="animate-drift-slow absolute -right-[20%] top-[10%] h-[75vmax] w-[75vmax] rounded-full opacity-60 blur-[140px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.45), rgba(139,92,246,0) 65%)",
        }}
      />
      <div
        className="animate-float absolute -bottom-[25%] left-[20%] h-[65vmax] w-[65vmax] rounded-full opacity-50 blur-[150px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(244,114,182,0.38), rgba(244,114,182,0) 65%)",
        }}
      />

      {/* Faint engineering grid, faded out toward the edges */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(233,238,252,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(233,238,252,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 40%, #000 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 40%, #000 20%, transparent 78%)",
        }}
      />

      {/* Vignette to keep text legible over the brightest blob centres */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, transparent 20%, rgba(4,5,10,0.55) 70%, rgba(4,5,10,0.92) 100%)",
        }}
      />
    </div>
  );
}
