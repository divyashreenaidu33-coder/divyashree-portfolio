"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import type { SkillCluster } from "@/data/profile";
import { SkillConstellation } from "./SkillConstellation";

type ConstellationCanvasProps = {
  clusters: SkillCluster[];
  hoveredId: string | null;
  focusId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

/**
 * The one place a second WebGL context is worth it: the constellation needs
 * pointer events, which cannot reach the fixed background canvas sitting behind
 * the page content. It is mounted only while the section is near the viewport
 * and torn down again afterwards, so the two contexts rarely coexist.
 */
export function ConstellationCanvas(props: ConstellationCanvasProps) {
  const tier = useDeviceTier();
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = holder.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "300px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (tier === "off") return null;

  return (
    <div
      ref={holder}
      className="relative h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]"
    >
      {near ? (
        <Canvas
          dpr={[1, tier === "high" ? 2 : 1.5]}
          camera={{ position: [0, 0, 11], fov: 45, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true }}
          onPointerMissed={() => props.onSelect("")}
        >
          <Suspense fallback={null}>
            <SkillConstellation {...props} />
          </Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}
