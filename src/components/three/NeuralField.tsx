"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollSignal } from "@/lib/signals";
import { pointFragmentShader, pointVertexShader } from "./shaders";

const BOUNDS = new THREE.Vector3(26, 15, 11);

/**
 * Neurons live in a flatter, tighter slab than the ambient motes. Keeping them
 * close together is what makes the synapses read as a mesh rather than as long
 * triangles stretched across the viewport.
 */
const NEURON_BOUNDS = new THREE.Vector3(21, 12, 4.5);

/** Sampled left-to-right so the whole field reads as one cyan-violet-rose sweep. */
const GRADIENT = [
  new THREE.Color("#38e8ff"),
  new THREE.Color("#8b5cf6"),
  new THREE.Color("#f472b6"),
];

const SPARKLE = new THREE.Color("#ffffff");
const sampled = new THREE.Color();

function gradientAt(t: number, out: THREE.Color) {
  const scaled = THREE.MathUtils.clamp(t, 0, 1) * (GRADIENT.length - 1);
  const index = Math.min(Math.floor(scaled), GRADIENT.length - 2);
  return out
    .copy(GRADIENT[index])
    .lerp(GRADIENT[index + 1], scaled - index);
}

type NeuralFieldProps = {
  /** Ambient drifting motes. Cheap: they never form links. */
  particleCount: number;
  /** Nodes that participate in the synapse network. Cost is O(n squared). */
  neuronCount: number;
  /** Hard cap on drawn synapses, so a dense moment cannot blow the budget. */
  maxLinks: number;
  linkDistance: number;
};

function buildPoints(count: number, spread: THREE.Vector3) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() * 2 - 1) * spread.x;
    positions[i * 3 + 1] = (Math.random() * 2 - 1) * spread.y;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * spread.z;

    // Hue follows horizontal position, with a scatter of white sparks so the
    // sweep does not look like a flat gradient overlay.
    const t = positions[i * 3] / spread.x / 2 + 0.5;
    gradientAt(t + (Math.random() - 0.5) * 0.18, sampled);
    if (Math.random() < 0.12) sampled.lerp(SPARKLE, 0.75);

    colors[i * 3] = sampled.r;
    colors[i * 3 + 1] = sampled.g;
    colors[i * 3 + 2] = sampled.b;

    scales[i] = 0.5 + Math.random() * 1.4;
    phases[i] = Math.random() * Math.PI * 2;
  }

  return { positions, colors, scales, phases };
}

export function NeuralField({
  particleCount,
  neuronCount,
  maxLinks,
  linkDistance,
}: NeuralFieldProps) {
  const group = useRef<THREE.Group>(null);
  const neuronPoints = useRef<THREE.Points>(null);
  const pointerWorld = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const motes = useMemo(() => buildPoints(particleCount, BOUNDS), [particleCount]);

  const neurons = useMemo(
    () => buildPoints(neuronCount, NEURON_BOUNDS),
    [neuronCount],
  );

  // Live copy of neuron positions, integrated on the CPU each frame because the
  // link geometry needs to know where they actually are.
  const neuronState = useMemo(() => {
    const pos = Float32Array.from(neurons.positions);
    const vel = new Float32Array(neuronCount * 3);
    for (let i = 0; i < neuronCount * 3; i++) {
      vel[i] = (Math.random() * 2 - 1) * 0.35;
    }
    return { pos, vel };
  }, [neurons, neuronCount]);

  const linkGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(maxLinks * 6), 3),
    );
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(new Float32Array(maxLinks * 6), 3),
    );
    geometry.setDrawRange(0, 0);
    return geometry;
  }, [maxLinks]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uRadius: { value: 7.5 },
      uSizeScale: { value: 0.42 },
    }),
    [],
  );

  const neuronUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uRadius: { value: 9 },
      uSizeScale: { value: 2.3 },
    }),
    [],
  );

  useFrame((state, rawDelta) => {
    // Clamp delta so a backgrounded tab does not teleport everything on return.
    const delta = Math.min(rawDelta, 0.05);
    const time = state.clock.elapsedTime;

    // Pointer in world units on the z = 0 plane.
    pointerWorld.current.set(
      (state.pointer.x * viewport.width) / 2,
      (state.pointer.y * viewport.height) / 2,
    );

    const pixelRatio = state.gl.getPixelRatio();

    for (const u of [uniforms, neuronUniforms]) {
      u.uTime.value = time;
      u.uPixelRatio.value = pixelRatio;
      u.uPointer.value.lerp(pointerWorld.current, 0.12);
      u.uPointerStrength.value = THREE.MathUtils.lerp(
        u.uPointerStrength.value,
        state.pointer.x === 0 && state.pointer.y === 0 ? 0 : 1,
        0.05,
      );
    }

    if (group.current) {
      // Slow drift plus a nudge from scroll velocity, so the field feels
      // physically connected to the page.
      group.current.rotation.y = Math.sin(time * 0.06) * 0.16;
      group.current.rotation.x = Math.cos(time * 0.05) * 0.09;
      group.current.position.y = scrollSignal.progress * 6;
      group.current.rotation.z += scrollSignal.velocity * 0.00004;
    }

    // Integrate neuron motion.
    const { pos, vel } = neuronState;
    for (let i = 0; i < neuronCount; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const iz = ix + 2;

      // A cheap divergence-free-ish flow field: enough structure to look
      // organic without the cost of real curl noise.
      vel[ix] += Math.sin(pos[iy] * 0.18 + time * 0.25) * delta * 0.5;
      vel[iy] += Math.cos(pos[iz] * 0.2 - time * 0.2) * delta * 0.5;
      vel[iz] += Math.sin(pos[ix] * 0.16 + time * 0.18) * delta * 0.35;

      vel[ix] *= 0.985;
      vel[iy] *= 0.985;
      vel[iz] *= 0.985;

      pos[ix] += vel[ix] * delta * 6;
      pos[iy] += vel[iy] * delta * 6;
      pos[iz] += vel[iz] * delta * 6;

      // Wrap at the bounds so the field never empties out.
      const bx = NEURON_BOUNDS.x;
      const by = NEURON_BOUNDS.y;
      const bz = NEURON_BOUNDS.z;
      if (pos[ix] > bx) pos[ix] = -bx;
      if (pos[ix] < -bx) pos[ix] = bx;
      if (pos[iy] > by) pos[iy] = -by;
      if (pos[iy] < -by) pos[iy] = by;
      if (pos[iz] > bz) pos[iz] = -bz;
      if (pos[iz] < -bz) pos[iz] = bz;
    }

    const neuronGeometry = neuronPoints.current?.geometry;
    if (neuronGeometry) {
      const attr = neuronGeometry.getAttribute("position") as THREE.BufferAttribute;
      (attr.array as Float32Array).set(pos);
      attr.needsUpdate = true;
    }

    // Rebuild the synapse list.
    const linkPos = linkGeometry.getAttribute("position") as THREE.BufferAttribute;
    const linkColor = linkGeometry.getAttribute("color") as THREE.BufferAttribute;
    const linkPosArray = linkPos.array as Float32Array;
    const linkColorArray = linkColor.array as Float32Array;

    const maxDistSq = linkDistance * linkDistance;
    let link = 0;

    for (let a = 0; a < neuronCount && link < maxLinks; a++) {
      const ax = pos[a * 3];
      const ay = pos[a * 3 + 1];
      const az = pos[a * 3 + 2];

      for (let b = a + 1; b < neuronCount && link < maxLinks; b++) {
        const dx = ax - pos[b * 3];
        const dy = ay - pos[b * 3 + 1];
        const dz = az - pos[b * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq > maxDistSq) continue;

        const o = link * 6;
        linkPosArray[o] = ax;
        linkPosArray[o + 1] = ay;
        linkPosArray[o + 2] = az;
        linkPosArray[o + 3] = pos[b * 3];
        linkPosArray[o + 4] = pos[b * 3 + 1];
        linkPosArray[o + 5] = pos[b * 3 + 2];

        // Closer synapses burn brighter; ones near the cursor go white-hot.
        const closeness = 1 - distSq / maxDistSq;
        const midX = (ax + pos[b * 3]) * 0.5;
        const midY = (ay + pos[b * 3 + 1]) * 0.5;
        const pointerDist = Math.hypot(
          midX - uniforms.uPointer.value.x,
          midY - uniforms.uPointer.value.y,
        );
        const heat = Math.max(0, 1 - pointerDist / 9) * uniforms.uPointerStrength.value;

        const r = 0.22 + heat * 0.78;
        const g = 0.75 * closeness + heat * 0.25;
        const bch = 1.0;

        for (let k = 0; k < 2; k++) {
          linkColorArray[o + k * 3] = r * (0.35 + closeness * 0.65);
          linkColorArray[o + k * 3 + 1] = g * (0.35 + closeness * 0.65);
          linkColorArray[o + k * 3 + 2] = bch * (0.35 + closeness * 0.65);
        }

        link++;
      }
    }

    linkPos.needsUpdate = true;
    linkColor.needsUpdate = true;
    linkGeometry.setDrawRange(0, link * 2);
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[motes.positions, 3]}
          />
          <bufferAttribute attach="attributes-aColor" args={[motes.colors, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[motes.scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[motes.phases, 1]} />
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

      <points ref={neuronPoints}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[neurons.positions, 3]}
          />
          <bufferAttribute attach="attributes-aColor" args={[neurons.colors, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[neurons.scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[neurons.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          uniforms={neuronUniforms}
          vertexShader={pointVertexShader}
          fragmentShader={pointFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments geometry={linkGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
