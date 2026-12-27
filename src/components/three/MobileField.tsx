"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollSignal } from "@/lib/signals";
import { pointFragmentShader, pointVertexShader } from "./shaders";

const COUNT = 520;
const SPREAD = new THREE.Vector3(16, 24, 7);

const PALETTE = [
  new THREE.Color("#38e8ff"),
  new THREE.Color("#8b5cf6"),
  new THREE.Color("#f472b6"),
];

/**
 * The phone scene. Deliberately not the desktop field with fewer particles:
 * no per-frame link rebuilding, no postprocessing, and motion driven by scroll
 * and device tilt rather than a cursor that does not exist on touch.
 */
export function MobileField() {
  const group = useRef<THREE.Group>(null);
  const tilt = useRef(new THREE.Vector2(0, 0));

  const data = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() * 2 - 1) * SPREAD.x;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * SPREAD.y;
      positions[i * 3 + 2] = (Math.random() * 2 - 1) * SPREAD.z;

      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      scales[i] = 0.7 + Math.random() * 1.8;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, colors, scales, phases };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uRadius: { value: 8 },
      uSizeScale: { value: 0.6 },
    }),
    [],
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();

    // A touch counts as a momentary gravity well; otherwise the field is calm.
    uniforms.uPointer.value.lerp(
      new THREE.Vector2(state.pointer.x * 8, state.pointer.y * 12),
      0.08,
    );

    if (!group.current) return;

    const target = scrollSignal.progress;
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      target * 14,
      0.06,
    );
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.08) * 0.12;
    group.current.rotation.y = tilt.current.x * 0.35;
    group.current.rotation.x = tilt.current.y * 0.2;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[data.colors, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[data.scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[data.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={pointVertexShader}
          fragmentShader={pointFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
