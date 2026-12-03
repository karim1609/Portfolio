import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface PortraitPanelProps {
  url: string;
  position?: [number, number, number];
  rotationY?: number;
  size?: number;
  reducedMotion?: boolean;
}

/**
 * 3D photo composition: the real portrait on a square panel with a bright
 * anodized metallic frame and gentle float.
 */
export function PortraitPanel({
  url,
  position = [0, 0, 0],
  rotationY = 0,
  size = 1.25,
  reducedMotion = false,
}: PortraitPanelProps) {
  const texture = useTexture(url);
  const groupRef = useRef<THREE.Group>(null);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.012;
  });

  const frame = size * 1.06;

  return (
    <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0} floatIntensity={reducedMotion ? 0 : 0.35}>
      <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
        {/* frame back */}
        <mesh position={[0, 0, -0.03]} castShadow receiveShadow>
          <boxGeometry args={[frame, frame, 0.05]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* accent edge frame */}
        <mesh position={[0, 0, -0.028]}>
          <boxGeometry args={[frame * 1.02, frame * 1.02, 0.03]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} metalness={0.85} roughness={0.25} transparent opacity={0.9} />
        </mesh>
        {/* portrait plane (1:1, no distortion) */}
        <mesh>
          <planeGeometry args={[size, size]} />
          <meshStandardMaterial map={texture} roughness={0.45} metalness={0.05} />
        </mesh>
        {/* glassy sheen overlay */}
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[size, size]} />
          <meshPhysicalMaterial transparent opacity={0.08} roughness={0.1} metalness={0} clearcoat={1} clearcoatRoughness={0.2} color="#ffffff" depthWrite={false} />
        </mesh>
      </group>
    </Float>
  );
}
