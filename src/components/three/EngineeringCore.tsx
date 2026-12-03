import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

interface EngineeringCoreProps {
  quality: 'high' | 'medium' | 'low';
  reducedMotion?: boolean;
  /** pointer parallax in [-1,1] + hover state */
  pointerRef: React.MutableRefObject<{ x: number; y: number; hovered?: boolean }>;
}

/** Deterministic Fibonacci sphere points for the luminous node network. */
function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }
  return pts;
}

/**
 * Central brushed-metal & luminous-glass structure representing software architecture:
 * titanium core, sky-blue wireframe shell, rotating orbitals, connected nodes.
 */
export function EngineeringCore({ quality, reducedMotion = false, pointerRef }: EngineeringCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  const nodeCount = quality === 'high' ? 26 : quality === 'medium' ? 18 : 12;
  const nodes = useMemo(() => fibonacciSphere(nodeCount, 1.78), [nodeCount]);

  // Connections between nearby nodes -> thin luminous lines.
  const connections = useMemo(() => {
    const segs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.05) segs.push([nodes[i], nodes[j]]);
      }
    }
    for (let i = 0; i < nodes.length; i += 4) segs.push([new THREE.Vector3(0, 0, 0), nodes[i]]);
    return segs;
  }, [nodes]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const hovered = Boolean(pointerRef.current.hovered);
    const g = groupRef.current;
    if (g) {
      const targetY = pointerRef.current.x * 0.45 + t * 0.08;
      const targetX = -pointerRef.current.y * 0.28;
      const targetScale = hovered ? 1.04 : 1;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.055);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.055);
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.06));
    }
    const boost = hovered ? 1.5 : 1;
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.2 * boost;
    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.12 * boost;
      shellRef.current.rotation.x += delta * 0.05 * boost;
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.24 * boost;
    if (ringBRef.current) ringBRef.current.rotation.x += delta * 0.18 * boost;
    if (ringCRef.current) ringCRef.current.rotation.y += delta * 0.14 * boost;
    if (nodesRef.current) nodesRef.current.rotation.y -= delta * 0.06 * boost;
  });

  return (
    <group ref={groupRef}>
      {/* Brushed titanium core */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.16} envMapIntensity={1.2} />
      </mesh>

      {/* Inner sky-cobalt light core */}
      <mesh scale={0.55}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial color="#0284c7" emissive="#38bdf8" emissiveIntensity={0.65} metalness={0.3} roughness={0.35} />
      </mesh>

      {/* Wireframe shell */}
      <mesh ref={shellRef} scale={1.34}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#0284c7" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.013, 12, 160]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.22} emissive="#0284c7" emissiveIntensity={0.25} />
      </mesh>
      <mesh ref={ringBRef} rotation={[1.1, 0.5, 0.2]}>
        <torusGeometry args={[2.25, 0.009, 12, 160]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringCRef} rotation={[0.4, 1.2, 0.6]}>
        <torusGeometry args={[1.62, 0.008, 12, 140]} />
        <meshBasicMaterial color="#0284c7" transparent opacity={0.48} />
      </mesh>

      {/* Luminous connected nodes */}
      <group ref={nodesRef}>
        {connections.map((seg, i) => (
          <Line key={i} points={seg} color="#0284c7" transparent opacity={0.26} lineWidth={1} />
        ))}
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#0284c7" emissiveIntensity={1.1} roughness={0.3} metalness={0.1} />
          </mesh>
        ))}
      </group>

      {/* Floating geometric elements */}
      {(quality !== 'low'
        ? [
            { p: [-2.4, 1.3, 0.4], s: 0.16, kind: 'box' as const },
            { p: [2.5, -1.1, 0.6], s: 0.14, kind: 'tetra' as const },
            { p: [2.1, 1.6, -0.8], s: 0.12, kind: 'octa' as const },
            { p: [-2.2, -1.4, -0.5], s: 0.13, kind: 'box' as const },
          ]
        : [
            { p: [2.3, 1.2, 0.4], s: 0.15, kind: 'octa' as const },
            { p: [-2.2, -1.2, -0.4], s: 0.14, kind: 'box' as const },
          ]
      ).map((f, i) => (
        <Float key={i} speed={reducedMotion ? 0 : 1.5} rotationIntensity={reducedMotion ? 0 : 0.7} floatIntensity={reducedMotion ? 0 : 0.85}>
          <mesh position={f.p as [number, number, number]} castShadow>
            {f.kind === 'box' && <boxGeometry args={[f.s, f.s, f.s]} />}
            {f.kind === 'tetra' && <tetrahedronGeometry args={[f.s]} />}
            {f.kind === 'octa' && <octahedronGeometry args={[f.s]} />}
            <meshStandardMaterial color="#e2e8f0" metalness={0.82} roughness={0.2} emissive="#0284c7" emissiveIntensity={0.18} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
