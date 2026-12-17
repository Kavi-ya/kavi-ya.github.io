'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import useThemeColors from './useThemeColors';

const R = 2;
const NODE_COUNT = 140;
const ARC_COUNT = 26;
const ARC_SEGMENTS = 40;

/** Evenly spread points on a sphere (Fibonacci lattice). */
function fibonacciSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r));
  }
  return pts;
}

function buildArcs(nodes: THREE.Vector3[]) {
  const curves: THREE.QuadraticBezierCurve3[] = [];
  while (curves.length < ARC_COUNT) {
    const a = nodes[Math.floor(Math.random() * nodes.length)];
    const b = nodes[Math.floor(Math.random() * nodes.length)];
    const d = a.distanceTo(b);
    if (d < 1 || d > 3.4) continue;
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + d * 0.45);
    curves.push(new THREE.QuadraticBezierCurve3(a, mid, b));
  }
  const pos = new Float32Array(ARC_COUNT * ARC_SEGMENTS * 2 * 3);
  let k = 0;
  curves.forEach((cv) => {
    const p = cv.getPoints(ARC_SEGMENTS);
    for (let i = 0; i < ARC_SEGMENTS; i++) {
      pos.set([p[i].x, p[i].y, p[i].z, p[i + 1].x, p[i + 1].y, p[i + 1].z], k);
      k += 6;
    }
  });
  return { curves, pos };
}

function Globe() {
  const c = useThemeColors();
  const group = useRef<THREE.Group>(null);
  const packets = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);

  const nodes = useMemo(() => fibonacciSphere(NODE_COUNT, R), []);
  const nodePos = useMemo(() => {
    const a = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => a.set([n.x, n.y, n.z], i * 3));
    return a;
  }, [nodes]);
  const { curves, pos } = useMemo(() => buildArcs(nodes), [nodes]);
  // each arc carries one packet with its own speed/offset; ~1 in 5 is a "threat"
  const meta = useMemo(
    () => curves.map((_, i) => ({ speed: 0.15 + Math.random() * 0.25, offset: Math.random(), threat: i % 5 === 0 })),
    [curves]
  );

  useFrame((state, dt) => {
    if (group.current) {
      group.current.rotation.y += dt * 0.08;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
    const mesh = packets.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    curves.forEach((cv, i) => {
      const m = meta[i];
      const u = (t * m.speed + m.offset) % 1;
      tmp.position.copy(cv.getPoint(u));
      tmp.scale.setScalar(m.threat ? 1.4 : 1);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  // colour per packet (normal vs threat), refreshed on theme change
  const colorKey = `${c.secondary}-${c.danger}`;
  const setColors = (mesh: THREE.InstancedMesh | null) => {
    packets.current = mesh;
    if (!mesh) return;
    const normal = new THREE.Color(c.secondary);
    const threat = new THREE.Color(c.danger);
    meta.forEach((m, i) => mesh.setColorAt(i, m.threat ? threat : normal));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color={c.isDark ? '#03140c' : '#ecfdf5'} transparent opacity={c.isDark ? 0.55 : 0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R, 24, 16]} />
        <meshBasicMaterial color={c.primary} wireframe transparent opacity={c.isDark ? 0.12 : 0.2} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
        </bufferGeometry>
        <pointsMaterial color={c.primary} size={0.06} sizeAttenuation transparent opacity={0.9} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={c.secondary} transparent opacity={c.isDark ? 0.35 : 0.5} />
      </lineSegments>
      <instancedMesh key={colorKey} ref={setColors} args={[undefined, undefined, curves.length]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export default function NetworkGlobeScene({ className = '' }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 6], fov: 45 }}>
      <Globe />
    </SceneCanvas>
  );
}
