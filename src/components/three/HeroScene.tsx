import { Suspense, useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Preload } from '@react-three/drei';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { StudioEnvironment } from './StudioEnvironment';
import { EngineeringCore } from './EngineeringCore';
import { Particles } from './Particles';
import { PortraitPanel } from './PortraitPanel';

const PORTRAIT_URL = '/portrait/portrait-512.webp';

/** The interactive 3D hero environment with bright studio lighting. Lazily loaded. */
export default function HeroScene() {
  const tier = useDeviceTier();
  const reducedMotion = usePrefersReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0, hovered: false });

  const quality = tier;
  const dpr = useMemo<[number, number]>(() => (tier === 'high' ? [1, 1.8] : tier === 'medium' ? [1, 1.4] : [1, 1]), [tier]);
  const shadows = tier !== 'low';

  return (
    <div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerRef.current.hovered = true;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
        pointerRef.current.hovered = false;
      }}
    >
      <Canvas
        shadows={shadows}
        dpr={dpr}
        camera={{ position: [0, 0.4, 5.4], fov: 42 }}
        gl={{ antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <StudioEnvironment intensity={0.95} />

        {/* Bright studio lighting */}
        <ambientLight intensity={0.85} />
        <hemisphereLight args={['#ffffff', '#dbeafe', 0.9]} />
        <directionalLight position={[4, 6, 5]} intensity={1.85} castShadow={shadows} shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-4, -2, 3]} intensity={1.4} color="#38bdf8" />
        <pointLight position={[3, 3, -3]} intensity={1.1} color="#6366f1" />
        <spotLight position={[0, 5, 2]} angle={0.5} penumbra={1} intensity={0.9} color="#ffffff" castShadow={shadows} />

        <Suspense fallback={null}>
          <EngineeringCore quality={quality} reducedMotion={reducedMotion} pointerRef={pointerRef} />

          {/* Actual portrait integrated into the composition */}
          <PortraitPanel
            url={PORTRAIT_URL}
            position={tier === 'low' ? [1.7, -0.5, 0.6] : [2.55, -0.55, 0.9]}
            rotationY={-0.55}
            size={tier === 'low' ? 0.95 : 1.15}
            reducedMotion={reducedMotion}
          />

          {quality !== 'low' && (
            <Particles count={quality === 'high' ? 200 : 120} radius={4.4} speed={reducedMotion ? 0 : 0.03} />
          )}

          {shadows && (
            <ContactShadows position={[0, -2.1, 0]} opacity={0.18} scale={9} blur={2.6} far={4} resolution={512} color="#1e3a8a" />
          )}

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
