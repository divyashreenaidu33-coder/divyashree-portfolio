"use client";

import dynamic from "next/dynamic";

/**
 * Keeps three.js out of the initial bundle entirely. The page paints from the
 * CSS backdrop, then this chunk loads and fades the WebGL layer in on top.
 */
const SceneCanvas = dynamic(
  () => import("./SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false },
);

export function Scene() {
  return <SceneCanvas />;
}
