"use client";

import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { SkillCluster } from "@/data/profile";

const RING_RADIUS = 4.1;
const SATELLITE_RADIUS = 1.5;

/** Golden-spiral distribution keeps satellites evenly spread on the shell. */
function satellitePositions(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * ring * radius,
        y * radius,
        Math.sin(theta) * ring * radius,
      ),
    );
  }

  return points;
}

function clusterAnchor(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return new THREE.Vector3(
    Math.cos(angle) * RING_RADIUS,
    Math.sin(angle) * RING_RADIUS * 0.42,
    Math.sin(angle * 2) * 1.1,
  );
}

type ClusterNodeProps = {
  cluster: SkillCluster;
  index: number;
  total: number;
  active: boolean;
  dimmed: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

function ClusterNode({
  cluster,
  index,
  total,
  active,
  dimmed,
  onHover,
  onSelect,
}: ClusterNodeProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  const anchor = useMemo(() => clusterAnchor(index, total), [index, total]);
  const satellites = useMemo(
    () => satellitePositions(cluster.skills.length, SATELLITE_RADIUS),
    [cluster.skills.length],
  );

  const spokes = useMemo(() => {
    const positions = new Float32Array(satellites.length * 6);
    satellites.forEach((point, i) => {
      positions[i * 6 + 3] = point.x;
      positions[i * 6 + 4] = point.y;
      positions[i * 6 + 5] = point.z;
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [satellites]);

  useFrame((state, delta) => {
    if (!group.current || !core.current) return;

    const time = state.clock.elapsedTime;

    // Active cluster steps toward the camera; the rest settle back.
    const targetZ = anchor.z + (active ? 1.5 : 0);
    const targetScale = active ? 1.28 : dimmed ? 0.82 : 1;

    group.current.position.z = THREE.MathUtils.damp(
      group.current.position.z,
      targetZ,
      4,
      delta,
    );
    group.current.position.y =
      anchor.y + Math.sin(time * 0.6 + index * 1.7) * 0.16;

    const scale = THREE.MathUtils.damp(
      group.current.scale.x,
      targetScale,
      5,
      delta,
    );
    group.current.scale.setScalar(scale);

    core.current.rotation.y += delta * (active ? 0.5 : 0.16);
    core.current.rotation.x += delta * 0.08;
  });

  const opacity = dimmed ? 0.3 : 1;

  return (
    <group ref={group} position={[anchor.x, anchor.y, anchor.z]}>
      {/* Oversized invisible hit area — small glowing dots are hard to hit. */}
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(cluster.id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(cluster.id);
        }}
      >
        <sphereGeometry args={[SATELLITE_RADIUS + 0.4, 12, 12]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <mesh ref={core}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial
          color={cluster.color}
          wireframe
          transparent
          opacity={opacity * 0.85}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.42, 20, 20]} />
        <meshBasicMaterial
          color={cluster.color}
          transparent
          opacity={opacity * (active ? 0.5 : 0.28)}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <lineSegments geometry={spokes}>
        <lineBasicMaterial
          color={cluster.color}
          transparent
          opacity={opacity * (active ? 0.38 : 0.14)}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {satellites.map((point, i) => (
        <mesh key={cluster.skills[i]} position={point}>
          <sphereGeometry args={[active ? 0.11 : 0.075, 10, 10]} />
          <meshBasicMaterial
            color={cluster.color}
            transparent
            opacity={opacity * (active ? 1 : 0.6)}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      <Html
        center
        position={[0, -SATELLITE_RADIUS - 0.55, 0]}
        distanceFactor={9}
        occlude={false}
        zIndexRange={[10, 0]}
      >
        <span
          className="pointer-events-none select-none whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.2em] transition-opacity duration-300"
          style={{
            color: cluster.color,
            opacity: dimmed ? 0.35 : 1,
            textShadow: `0 0 12px ${cluster.color}`,
          }}
        >
          {cluster.name}
        </span>
      </Html>

      {active ? (
        <Html
          center
          position={[0, SATELLITE_RADIUS + 0.5, 0]}
          distanceFactor={9}
          occlude={false}
          zIndexRange={[10, 0]}
        >
          <span className="pointer-events-none block max-w-[16rem] select-none text-center text-[0.7rem] leading-snug text-ink">
            {cluster.blurb}
          </span>
        </Html>
      ) : null}
    </group>
  );
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

/** Eases the camera toward whichever cluster is focused. */
function FocusRig({
  clusters,
  focusId,
  orbit,
}: {
  clusters: SkillCluster[];
  focusId: string | null;
  orbit: React.RefObject<THREE.Group | null>;
}) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 11)).current;
  const lookAt = useRef(new THREE.Vector3(0, 0, 0)).current;
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0)).current;

  useFrame((state, delta) => {
    const index = clusters.findIndex((c) => c.id === focusId);

    if (index >= 0) {
      // The ring never stops turning, so the anchor has to be rotated into
      // world space or the camera would track an empty patch of sky.
      const anchor = clusterAnchor(index, clusters.length).applyAxisAngle(
        Y_AXIS,
        orbit.current?.rotation.y ?? 0,
      );
      target.set(anchor.x * 0.55, anchor.y * 0.55, 7.6);
      lookAt.copy(anchor);
    } else {
      target.set(state.pointer.x * 1.2, state.pointer.y * 0.7, 11);
      lookAt.set(0, 0, 0);
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, target.x, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, target.y, 3, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, target.z, 3, delta);

    currentLookAt.lerp(lookAt, 1 - Math.exp(-3 * delta));
    camera.lookAt(currentLookAt);
  });

  return null;
}

type SkillConstellationProps = {
  clusters: SkillCluster[];
  hoveredId: string | null;
  focusId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

export function SkillConstellation({
  clusters,
  hoveredId,
  focusId,
  onHover,
  onSelect,
}: SkillConstellationProps) {
  const orbit = useRef<THREE.Group>(null);
  const activeId = hoveredId ?? focusId;

  useFrame((state, delta) => {
    if (!orbit.current) return;
    // The whole ring keeps turning, but slows right down while a cluster is
    // being inspected so labels stay readable.
    orbit.current.rotation.y += delta * (activeId ? 0.02 : 0.11);
  });

  return (
    <>
      <FocusRig clusters={clusters} focusId={focusId} orbit={orbit} />
      <group ref={orbit}>
        {clusters.map((cluster, i) => (
          <ClusterNode
            key={cluster.id}
            cluster={cluster}
            index={i}
            total={clusters.length}
            active={activeId === cluster.id}
            dimmed={Boolean(activeId) && activeId !== cluster.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}
