"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function GoldDust() {
  const points = useRef<THREE.Points>(null);
  const count = 900;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.getElapsedTime();
    points.current.rotation.y = t * 0.015;
    points.current.position.y = Math.sin(t * 0.08) * 0.15;
    points.current.position.x =
      THREE.MathUtils.lerp(
        points.current.position.x,
        state.pointer.x * 0.4,
        0.02
      ) || 0;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#D4AF37"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function ArchLines() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.z = Math.sin(t * 0.05) * 0.02;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.08,
      0.03
    );
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.12,
      0.03
    );
  });

  const lines = useMemo(() => {
    const items: { points: THREE.Vector3[] }[] = [];
    for (let i = 0; i < 5; i++) {
      const z = -2 - i * 1.4;
      const s = 3.4 + i * 0.9;
      items.push({
        points: [
          new THREE.Vector3(-s, -s * 0.55, z),
          new THREE.Vector3(s, -s * 0.55, z),
          new THREE.Vector3(s, s * 0.55, z),
          new THREE.Vector3(-s, s * 0.55, z),
          new THREE.Vector3(-s, -s * 0.55, z),
        ],
      });
    }
    return items;
  }, []);

  return (
    <group ref={group}>
      {lines.map((l, i) => (
        <line key={i}>
          <bufferGeometry
            attach="geometry"
            onUpdate={(geo) => geo.setFromPoints(l.points)}
          />
          <lineBasicMaterial
            attach="material"
            color="#D4AF37"
            transparent
            opacity={0.09 + i * 0.02}
          />
        </line>
      ))}
    </group>
  );
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      state.pointer.x * 0.3,
      0.02
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      state.pointer.y * 0.2,
      0.02
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ArchLines />
      <GoldDust />
      <Rig />
    </Canvas>
  );
}
