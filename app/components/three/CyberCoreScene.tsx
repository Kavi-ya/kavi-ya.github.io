'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import useThemeColors from './useThemeColors';

/** Points scattered on a sphere shell. */
function makeShell(count: number, rMin: number, rMax: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random() * 2 - 1;
    const t = Math.random() * Math.PI * 2;
    const r = rMin + Math.random() * (rMax - rMin);
    const s = Math.sqrt(1 - u * u);
    pos[i * 3] = r * s * Math.cos(t);
    pos[i * 3 + 1] = r * u;
    pos[i * 3 + 2] = r * s * Math.sin(t);
  }
  return pos;
}

function OrbitRing({ radius, tilt, speed, color, sats }: { radius: number; tilt: [number, number, number]; speed: number; color: string; sats: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <group ref={group}>
        <mesh>
          <torusGeometry args={[radius, 0.008, 8, 160]} />
          <meshBasicMaterial color={color} transparent opacity={0.55} />
        </mesh>
        {Array.from({ length: sats }).map((_, i) => {
          const a = (i / sats) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshBasicMaterial color={color} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Core() {
  const c = useThemeColors();
  const root = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const heart = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const shellPos = useMemo(() => makeShell(900, 2.6, 3.6), []);

  // Lives inside its own panel: centre it and fit it to the panel's shorter side.
  const x = 0;
  const scale = viewport.aspect < 1 ? Math.max(0.55, viewport.aspect * 0.85) : 0.88;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y += dt * 0.15;
      outer.current.rotation.x += dt * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y -= dt * 0.35;
      inner.current.rotation.z += dt * 0.2;
    }
    if (heart.current) heart.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.12);
    if (shell.current) shell.current.rotation.y -= dt * 0.03;
    if (root.current) {
      // gentle pointer parallax
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.35, 0.04);
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, -state.pointer.y * 0.25, 0.04);
      root.current.position.y = Math.sin(t * 0.8) * 0.12;
    }
  });

  return (
    <group position={[x, 0, 0]} scale={scale}>
      <group ref={root}>
        <mesh ref={outer}>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshBasicMaterial color={c.primary} wireframe transparent opacity={c.isDark ? 0.45 : 0.6} />
        </mesh>
        <mesh ref={inner}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshBasicMaterial color={c.secondary} wireframe transparent opacity={0.8} />
        </mesh>
        <mesh ref={heart}>
          <icosahedronGeometry args={[0.38, 2]} />
          <meshBasicMaterial color={c.primary} transparent opacity={0.55} />
        </mesh>
        <OrbitRing radius={2.2} tilt={[Math.PI / 2.4, 0, 0]} speed={0.6} color={c.primary} sats={3} />
        <OrbitRing radius={2.45} tilt={[Math.PI / 3, Math.PI / 4, 0]} speed={-0.4} color={c.secondary} sats={2} />
        <OrbitRing radius={2.7} tilt={[-Math.PI / 5, -Math.PI / 3, 0]} speed={0.3} color={c.accent} sats={4} />
        <points ref={shell}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[shellPos, 3]} />
          </bufferGeometry>
          <pointsMaterial color={c.primary} size={0.025} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
        </points>
      </group>
    </group>
  );
}

export default function CyberCoreScene() {
  return (
    <SceneCanvas className="scene-hero" camera={{ position: [0, 0, 7.5], fov: 50 }}>
      <Core />
    </SceneCanvas>
  );
}
