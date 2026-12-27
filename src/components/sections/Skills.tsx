"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { skillClusters } from "@/data/profile";

const ConstellationCanvas = dynamic(
  () =>
    import("@/components/three/ConstellationCanvas").then(
      (m) => m.ConstellationCanvas,
    ),
  { ssr: false },
);

export function Skills() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);

  const activeId = hoveredId ?? focusId;

  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title={
        <>
          Four clusters, one <span className="text-gradient">delivery loop</span>
        </>
      }
      intro="Model reasoning at the top, event-driven AWS underneath, and a backend that has already survived payroll and healthcare traffic. Hover a node to isolate it, or click to fly the camera in."
    >
      <ConstellationCanvas
        clusters={skillClusters}
        hoveredId={hoveredId}
        focusId={focusId}
        onHover={setHoveredId}
        onSelect={(id) => setFocusId((current) => (current === id ? null : id || null))}
      />

      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {skillClusters.map((cluster, i) => {
          const dimmed = Boolean(activeId) && activeId !== cluster.id;

          return (
            <Reveal as="li" key={cluster.id} delay={0.08 * i}>
              <article
                className="glass group h-full overflow-hidden p-7 transition-all duration-500"
                style={{
                  opacity: dimmed ? 0.45 : 1,
                  borderColor:
                    activeId === cluster.id ? cluster.color : undefined,
                }}
                onMouseEnter={() => setHoveredId(cluster.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  className="mb-5 h-px w-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${cluster.color}, transparent)`,
                  }}
                />

                <div className="flex items-baseline gap-3">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      background: cluster.color,
                      boxShadow: `0 0 18px ${cluster.color}`,
                    }}
                  />
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {cluster.name}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-faint">
                  {cluster.blurb}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
