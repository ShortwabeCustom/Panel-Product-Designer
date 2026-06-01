"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const C_ELECTRIC = "#5BB9FF";
const C_VIOLET = "#8C7BFF";

// Partículas convergentes: salen desde posiciones dispersas y orbitan el núcleo central
function ConvergenceField() {
  const ref = useRef<THREE.Points>(null);
  const count = 200;

  const { geometry, phases } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const phis: number[] = [];
    const thetas: number[] = [];
    const radii: number[] = [];
    const speeds: number[] = [];

    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      radii.push(r);
      phis.push(phi);
      thetas.push(theta);
      speeds.push(0.3 + Math.random() * 0.5);

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return { geometry: g, phases: { radii, phis, thetas, speeds } };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    const pos = ref.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const speed = phases.speeds[i];
      const phi   = phases.phis[i] + t * speed * 0.04;
      const theta = phases.thetas[i] + t * speed * 0.06;
      // Radio que oscila — efecto de convergencia y expansión
      const r = phases.radii[i] * (0.85 + Math.sin(t * speed * 0.5 + i) * 0.15);

      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    pos.needsUpdate = true;
    ref.current.rotation.y = t * 0.06;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.022}
        color={C_ELECTRIC}
        transparent
        opacity={0.50}
        sizeAttenuation
      />
    </points>
  );
}

function CoreNucleus() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.06);
  });

  return (
    <group>
      {/* Gran halo */}
      <mesh>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color={C_ELECTRIC}
          emissive={C_ELECTRIC}
          emissiveIntensity={0.3}
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>
      {/* Capa media */}
      <mesh>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial
          color={C_VIOLET}
          emissive={C_VIOLET}
          emissiveIntensity={0.6}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
      {/* Núcleo central */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={C_ELECTRIC}
          emissiveIntensity={2.2}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </group>
  );
}

function OrbitalShell() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = clock.elapsedTime * 0.08;
  });

  return (
    <>
      <mesh rotation={[0.4, 0, 0]}>
        <torusGeometry args={[1.8, 0.005, 4, 120]} />
        <meshStandardMaterial color={C_ELECTRIC} emissive={C_ELECTRIC} emissiveIntensity={0.4} transparent opacity={0.22} />
      </mesh>
      <mesh ref={ringRef} rotation={[-0.5, 0.3, 0]}>
        <torusGeometry args={[2.6, 0.004, 4, 120]} />
        <meshStandardMaterial color={C_VIOLET} emissive={C_VIOLET} emissiveIntensity={0.3} transparent opacity={0.15} />
      </mesh>
    </>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 0.18 - groupRef.current.rotation.y) * 0.035;
    groupRef.current.rotation.x += (-mouse.y * 0.10 - groupRef.current.rotation.x) * 0.035;
  });

  return (
    <>
      <ambientLight intensity={0.08} />
      <pointLight position={[4, 4, 4]}   intensity={2.2} color={C_ELECTRIC} />
      <pointLight position={[-4, -3, -4]} intensity={1.0} color={C_VIOLET} />
      <pointLight position={[0, 0, 5]}   intensity={0.5} color="#FFFFFF" />
      <group ref={groupRef}>
        <CoreNucleus />
        <OrbitalShell />
        <ConvergenceField />
      </group>
    </>
  );
}

export default function ClosingScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.0, 7.0], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
