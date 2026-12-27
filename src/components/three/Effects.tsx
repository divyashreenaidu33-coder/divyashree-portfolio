"use client";

import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

/**
 * Desktop-only. The additive points are already bright, so bloom only needs to
 * catch the hottest cores — a low threshold here turns the whole scene to mush.
 */
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={1.9}
        luminanceThreshold={0.1}
        luminanceSmoothing={0.6}
        mipmapBlur
        radius={0.82}
      />
      <Vignette
        offset={0.4}
        darkness={0.5}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
