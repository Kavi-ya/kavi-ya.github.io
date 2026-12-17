'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import useThemeColors from './useThemeColors';

const STREAMS = 70;
const DEPTH = 40;

/** Streaks of data flying through a hexagonal tunnel towards the viewer. */
function Tunnel() {
  const c = useThemeColors();
  const tunnel = useRef<THREE.Group>(null);
  const streaks = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);

  const lanes = useMemo(
    () =>
      Array.from({ length: STREAMS }, () => {
        const a = Math.random() * Math.PI * 2;
        const r = 2.2 + Math.random() * 1.6;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: -Math.random() * DEPTH, speed: 6 + Math.random() * 10, len: 0.6 + Math.random() * 1.6 };
      }),
    []
  );
  const rings = useMemo(() => Array.from({ length: 14 }, (_, i) => -i * (DEPTH / 14)), []);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, dt) => {
    if (tunnel.current) {
      tunnel.current.rotation.z += dt * 0.05;
      tunnel.current.rotation.y = THREE.MathUtils.lerp(tunnel.current.rotation.y, state.pointer.x * 0.08, 0.05);
      tunnel.current.rotation.x = THREE.MathUtils.lerp(tunnel.current.rotation.x, -state.pointer.y * 0.06, 0.05);
    }
    ringRefs.current.forEach((m) => {
      if (!m) return;
      m.position.z += dt * 3;
      if (m.position.z > 4) m.position.z -= DEPTH;
      const mat = m.material as THREE.MeshBasicMaterial;
      // fade in from the far end, fade out near the camera
      mat.opacity = THREE.MathUtils.clamp((m.position.z + DEPTH) / DEPTH, 0, 1) * THREE.MathUtils.clamp((4 - m.position.z) / 3, 0, 1) * 0.5;
    });
    const mesh = streaks.current;
    if (!mesh) return;
    lanes.forEach((l, i) => {
      l.z += dt * l.speed;
      if (l.z > 4) l.z = -DEPTH;
      tmp.position.set(l.x, l.y, l.z);
      tmp.scale.set(1, 1, l.len);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={tunnel}>
      {rings.map((z, i) => (
        <mesh key={i} position={[0, 0, z]} ref={(m) => { ringRefs.current[i] = m; }}>
          <torusGeometry args={[4, 0.012, 4, 6]} />
          <meshBasicMaterial color={c.primary} transparent opacity={0.4} />
        </mesh>
      ))}
      <instancedMesh ref={streaks} args={[undefined, undefined, STREAMS]}>
        <boxGeometry args={[0.025, 0.025, 1]} />
        <meshBasicMaterial color={c.secondary} transparent opacity={c.isDark ? 0.8 : 0.9} />
      </instancedMesh>
    </group>
  );
}

export default function DataTunnelScene({ className = '' }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 5], fov: 70 }}>
      <Tunnel />
    </SceneCanvas>
  );
}
