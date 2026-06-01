"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const C_ELECTRIC = "#5BB9FF";
const C_VIOLET = "#8C7BFF";

const STEPS = [
  "Discovery", "Definición", "Hipótesis", "Prototipo",
  "Validación", "Iteración", "Medición", "Mejora",
];

const RING_RADIUS = 2.0;

// Genera puntos equidistantes sobre el torus en el plano XZ
function stepPosition(i: number, total: number, r: number): [number, number, number] {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(angle) * r, 0, Math.sin(angle) * r];
}

function RingPath() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.y = clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ringRef} rotation={[0.18, 0, 0]}>
      <torusGeometry args={[RING_RADIUS, 0.007, 6, 180]} />
      <meshStandardMaterial
        color={C_ELECTRIC}
        emissive={C_ELECTRIC}
        emissiveIntensity={0.5}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

function StepNodes() {
  const pulseRef = useRef<THREE.Mesh>(null);
  const n = STEPS.length;

  // Pulso viajando por el loop
  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = clock.elapsedTime * 0.4;
    const angle = t * Math.PI * 2 - Math.PI / 2;
    const r = RING_RADIUS;
    pulseRef.current.position.set(
      Math.cos(angle) * r,
      Math.sin(t * 0.18) * 0.08, // leve oscilación Y
      Math.sin(angle) * r
    );
  });

  const positions = useMemo(
    () => Array.from({ length: n }, (_, i) => stepPosition(i, n, RING_RADIUS)),
    [n]
  );

  return (
    <group rotation={[0.18, 0, 0]}>
      {/* Nodos estáticos */}
      {positions.map((pos, i) => (
        <mesh key={STEPS[i]} position={pos}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial
            color={C_ELECTRIC}
            emissive={C_ELECTRIC}
            emissiveIntensity={0.9}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      ))}
      {/* Pulso animado */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={C_ELECTRIC}
          emissiveIntensity={2.5}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </group>
  );
}

function InnerRing() {
  return (
    <mesh rotation={[0.18, 0, 0]}>
      <torusGeometry args={[RING_RADIUS * 0.62, 0.004, 4, 100]} />
      <meshStandardMaterial
        color={C_VIOLET}
        emissive={C_VIOLET}
        emissiveIntensity={0.3}
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 60;

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = RING_RADIUS * (0.7 + Math.random() * 0.7);
      pos[i * 3]     = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.04;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.022} color={C_ELECTRIC} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 4, 2]}  intensity={2.5} color={C_ELECTRIC} />
      <pointLight position={[0, -3, -2]} intensity={1.0} color={C_VIOLET} />
      <InnerRing />
      <RingPath />
      <StepNodes />
      <Particles />
    </>
  );
}

export default function LoopScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.2, 5.5], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
