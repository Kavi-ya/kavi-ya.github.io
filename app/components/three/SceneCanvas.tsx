'use client';

import { Canvas } from '@react-three/fiber';
import { ReactNode, useEffect, useRef, useState } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
};

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Wrapper for decorative 3D scenes:
 * - mounts the WebGL canvas only once the section nears the viewport
 * - pauses rendering while the section is off-screen
 * - renders a single static frame when the user prefers reduced motion
 */
export default function SceneCanvas({ children, className = '', camera = { position: [0, 0, 6], fov: 50 } }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(hasWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);

    const el = hostRef.current;
    if (!el) return () => mq.removeEventListener('change', onChange);
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <div ref={hostRef} className={`scene-3d ${className}`} aria-hidden="true">
      {mounted && supported && (
        <Canvas
          camera={camera}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
        >
          {children}
        </Canvas>
      )}
    </div>
  );
}
