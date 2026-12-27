"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { Effects } from "./Effects";
import { MobileField } from "./MobileField";
import { NeuralField } from "./NeuralField";

/** Eases the camera toward the pointer so the field has parallax depth. */
function CameraRig({ strength }: { strength: number }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3()).current;

  useFrame((state) => {
    target.set(
      state.pointer.x * strength,
      state.pointer.y * strength * 0.6,
      camera.position.z,
    );
    camera.position.lerp(target, 0.03);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function SceneCanvas() {
  const tier = useDeviceTier();
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  // A hidden tab should not be burning GPU on a background animation.
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (tier === "off") return null;

  const high = tier === "high";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] transition-opacity duration-[1600ms] ease-out"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, high ? 2 : 1.5]}
        camera={{ position: [0, 0, 26], fov: 55, near: 0.1, far: 120 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          setReady(true);
        }}
      >
        <Suspense fallback={null}>
          <CameraRig strength={high ? 2.4 : 0.8} />
          {high ? (
            <NeuralField
              particleCount={2600}
              neuronCount={300}
              maxLinks={1100}
              linkDistance={2.9}
            />
          ) : (
            <MobileField />
          )}
          {high ? <Effects /> : null}
        </Suspense>
      </Canvas>
    </div>
  );
}
