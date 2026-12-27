"use client";

import { useEffect, useState } from "react";

/**
 * "off"  — no WebGL, or the visitor asked for reduced motion. CSS backdrop only.
 * "low"  — phones and weak hardware. Lighter scene, no postprocessing.
 * "high" — desktop with a real GPU. Full particle count and bloom.
 */
export type DeviceTier = "off" | "low" | "high";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "off";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "off";
  }

  if (!detectWebGL()) return "off";

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 900;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

  if (coarse || narrow || cores <= 4 || memory <= 4) return "low";

  return "high";
}

export function useDeviceTier(): DeviceTier {
  // Starts at "off" so the server render and first paint are always the
  // lightweight CSS backdrop; WebGL is an upgrade applied after mount.
  const [tier, setTier] = useState<DeviceTier>("off");

  useEffect(() => {
    const update = () => setTier(detectTier());
    update();

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", update);
    window.addEventListener("resize", update);

    return () => {
      motion.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return tier;
}
