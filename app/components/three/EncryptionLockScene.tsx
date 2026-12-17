'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import useThemeColors from './useThemeColors';

/** A ring of small "bit" blocks that spins around the lock. */
function CipherRing({ radius, count, speed, tilt, color }: { radius: number; count: number; speed: number; tilt: number; color: string }) {
  const ring = useRef<THREE.InstancedMesh>(null);
  const spin = useRef<THREE.Group>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const bits = useMemo(() => Array.from({ length: count }, () => (Math.random() > 0.5 ? 1 : 0)), [count]);

  useFrame((state, dt) => {
    if (spin.current) spin.current.rotation.y += dt * speed;
    const mesh = ring.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      tmp.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      tmp.rotation.set(0, -a, 0);
      // bits "flip" as a wave travels around the ring
      const flip = Math.sin(t * 3 + i * 0.6) > 0.6 ? 1 - bits[i] : bits[i];
      tmp.scale.set(1, flip ? 2.2 : 0.8, 1);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      <group ref={spin}>
        <instancedMesh ref={ring} args={[undefined, undefined, count]}>
          <boxGeometry args={[0.07, 0.07, 0.07]} />
          <meshBasicMaterial color={color} transparent opacity={0.85} />
        </instancedMesh>
      </group>
    </group>
  );
}

function Lock() {
  const c = useThemeColors();
  const root = useRef<THREE.Group>(null);
  const shackle = useRef<THREE.Group>(null);
  const keyhole = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (root.current) {
      root.current.rotation.y = Math.sin(t * 0.5) * 0.5 + state.pointer.x * 0.3;
      root.current.position.y = Math.sin(t * 0.9) * 0.08;
    }
    // 6s cycle: locked -> unlocking -> open -> locking
    const phase = (t % 6) / 6;
    const open = phase < 0.5 ? 0 : phase < 0.6 ? (phase - 0.5) / 0.1 : phase < 0.9 ? 1 : 1 - (phase - 0.9) / 0.1;
    if (shackle.current) {
      shackle.current.position.y = 0.55 + open * 0.35;
      shackle.current.rotation.y = open * 0.6;
    }
    if (keyhole.current) keyhole.current.color.set(open > 0.5 ? c.secondary : c.primary);
  });

  return (
    <group ref={root} scale={0.95}>
      {/* body */}
      <mesh>
        <boxGeometry args={[1.4, 1.1, 0.5]} />
        <meshBasicMaterial color={c.isDark ? '#06130d' : '#ecfdf5'} transparent opacity={0.85} />
      </mesh>
      <mesh>
        <boxGeometry args={[1.42, 1.12, 0.52]} />
        <meshBasicMaterial color={c.primary} wireframe />
      </mesh>
      {/* keyhole */}
      <mesh position={[0, 0.1, 0.27]}>
        <circleGeometry args={[0.12, 24]} />
        <meshBasicMaterial ref={keyhole} color={c.primary} />
      </mesh>
      <mesh position={[0, -0.12, 0.27]}>
        <planeGeometry args={[0.08, 0.3]} />
        <meshBasicMaterial color={c.primary} />
      </mesh>
      {/* shackle (half torus + legs), pivots on the left leg */}
      <group ref={shackle} position={[0, 0.55, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <torusGeometry args={[0.45, 0.07, 12, 32, Math.PI]} />
          <meshBasicMaterial color={c.secondary} />
        </mesh>
        <mesh position={[-0.45, 0.15, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 12]} />
          <meshBasicMaterial color={c.secondary} />
        </mesh>
        <mesh position={[0.45, 0.15, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 12]} />
          <meshBasicMaterial color={c.secondary} />
        </mesh>
      </group>
      <CipherRing radius={1.5} count={48} speed={0.5} tilt={0.35} color={c.primary} />
      <CipherRing radius={1.85} count={60} speed={-0.35} tilt={-0.25} color={c.secondary} />
      <CipherRing radius={2.2} count={72} speed={0.22} tilt={0.1} color={c.accent} />
    </group>
  );
}

export default function EncryptionLockScene({ className = '' }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0.35, 4.6], fov: 45 }}>
      <Lock />
    </SceneCanvas>
  );
}
