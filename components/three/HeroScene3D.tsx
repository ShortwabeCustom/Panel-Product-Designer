"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const C_ELECTRIC = "#5BB9FF";
const C_VIOLET = "#8C7BFF";

const NODES = [
  { label: "Evidencia",  x:  2.15, y:  0.40, z:  0.30 },
  { label: "Usuario",    x:  0.50, y: -0.25, z:  2.05 },
  { label: "Negocio",    x: -1.95, y:  0.55, z:  1.00 },
  { label: "Tecnología", x: -2.10, y: -0.35, z: -0.85 },
  { label: "Interfaz",   x:  0.25, y:  0.65, z: -2.15 },
  { label: "Impacto",    x:  1.55, y: -0.30, z: -1.75 },
];

function Nucleus() {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.045);
    }
  });

  return (
    <group>
      {/* Halo exterior */}
      <mesh renderOrder={-1}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshStandardMaterial
          color={C_ELECTRIC}
          emissive={C_ELECTRIC}
          emissiveIntensity={0.35}
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </mesh>
      {/* Capa media */}
      <mesh>
        <sphereGeometry args={[0.44, 32, 32]} />
        <meshStandardMaterial
          color={C_ELECTRIC}
          emissive={C_ELECTRIC}
          emissiveIntensity={0.7}
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>
      {/* Núcleo sólido */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.26, 32, 32]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={C_ELECTRIC}
          emissiveIntensity={2.0}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </group>
  );
}

function OrbitalRings() {
  return (
    <>
      <mesh rotation={[Math.PI / 2 - 0.12, 0, 0]}>
        <torusGeometry args={[1.62, 0.006, 4, 128]} />
        <meshStandardMaterial color={C_ELECTRIC} emissive={C_ELECTRIC} emissiveIntensity={0.5} transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 2 + 0.22, 0.28, 0]}>
        <torusGeometry args={[2.12, 0.005, 4, 128]} />
        <meshStandardMaterial color={C_ELECTRIC} emissive={C_ELECTRIC} emissiveIntensity={0.35} transparent opacity={0.20} />
      </mesh>
      <mesh rotation={[Math.PI / 2 - 0.28, -0.18, 0.08]}>
        <torusGeometry args={[2.62, 0.004, 4, 128]} />
        <meshStandardMaterial color={C_VIOLET} emissive={C_VIOLET} emissiveIntensity={0.3} transparent opacity={0.16} />
      </mesh>
    </>
  );
}

function ConnectionLines() {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos: number[] = [];
    NODES.forEach((n) => { pos.push(0, 0, 0, n.x, n.y, n.z); });
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={C_ELECTRIC} transparent opacity={0.18} />
    </lineSegments>
  );
}

function OrbitalNodes() {
  return (
    <>
      {NODES.map((n, i) => (
        <group key={n.label} position={[n.x, n.y, n.z]}>
          <mesh>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial
              color={i === 5 ? C_VIOLET : C_ELECTRIC}
              emissive={i === 5 ? C_VIOLET : C_ELECTRIC}
              emissiveIntensity={1.3}
            />
          </mesh>
          <Html distanceFactor={7} occlude={false} style={{ pointerEvents: "none" }}>
            <span
              style={{
                fontSize: "9px",
                fontFamily: "'Space Mono', 'Roboto Mono', monospace",
                letterSpacing: "0.20em",
                textTransform: "uppercase",
                color: i === 5 ? "#A89CFF" : "#72CBFF",
                whiteSpace: "nowrap",
                textShadow: "0 0 16px rgba(91,185,255,0.6)",
                userSelect: "none",
              }}
            >
              {n.label}
            </span>
          </Html>
        </group>
      ))}
    </>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 110;

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.random() * 2.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.55;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.055;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.035) * 0.07;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.026} color={C_ELECTRIC} transparent opacity={0.42} sizeAttenuation />
    </points>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 0.25 - groupRef.current.rotation.y) * 0.04;
    groupRef.current.rotation.x += (-mouse.y * 0.12 - groupRef.current.rotation.x) * 0.04;
  });

  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[5, 5, 5]}   intensity={2.5} color={C_ELECTRIC} />
      <pointLight position={[-5, -3, -5]} intensity={1.2} color={C_VIOLET} />
      <pointLight position={[0, 0, 4]}   intensity={0.6} color="#FFFFFF" />
      <group ref={groupRef}>
        <Nucleus />
        <OrbitalRings />
        <ConnectionLines />
        <OrbitalNodes />
        <Particles />
      </group>
    </>
  );
}

export default function HeroScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.8, 6.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
