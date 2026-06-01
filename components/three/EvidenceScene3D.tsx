"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const C_ELECTRIC = "#5BB9FF";
const C_VIOLET = "#8C7BFF";
const C_AMBER = "#F5B942";

// Ruta narrativa: Sucursal → Campo → Sistemas → Hallazgos → Backlog
const ROUTE_NODES = [
  { label: "Sucursal",   x: -3.2, y:  0.0, z: 0.0, color: C_ELECTRIC },
  { label: "Campo",      x: -1.4, y:  0.5, z: 0.8, color: C_ELECTRIC },
  { label: "Sistemas",   x:  0.2, y: -0.3, z: 0.2, color: C_VIOLET   },
  { label: "Hallazgos",  x:  1.8, y:  0.4, z: -0.6, color: C_AMBER   },
  { label: "Backlog",    x:  3.3, y:  0.0, z: 0.0, color: C_ELECTRIC },
];

// Nodos secundarios: representan actores dispersos
const SCATTER_NODES = [
  { x: -2.8, y:  1.1, z:  0.9 },
  { x: -1.0, y: -0.9, z:  1.2 },
  { x:  0.8, y:  1.0, z:  0.7 },
  { x:  1.2, y: -1.1, z: -0.8 },
  { x:  2.4, y:  0.8, z:  0.9 },
  { x: -0.4, y:  1.3, z: -0.9 },
];

function RouteSpline() {
  const groupRef = useRef<THREE.Group>(null);

  const lineMesh = useMemo(() => {
    const points = ROUTE_NODES.map((n) => new THREE.Vector3(n.x, n.y, n.z));
    const curve = new THREE.CatmullRomCurve3(points);
    const pts = curve.getPoints(80);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const m = new THREE.LineBasicMaterial({ color: C_ELECTRIC, transparent: true, opacity: 0.45 });
    return new THREE.Line(g, m);
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.12) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <primitive object={lineMesh} />
    </group>
  );
}

function ScatterLines() {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos: number[] = [];
    SCATTER_NODES.forEach((s) => {
      // Conectar cada nodo satélite al nodo de ruta más cercano
      const nearest = ROUTE_NODES.reduce((best, n) => {
        const d = Math.hypot(n.x - s.x, n.y - s.y, n.z - s.z);
        const bd = Math.hypot(best.x - s.x, best.y - s.y, best.z - s.z);
        return d < bd ? n : best;
      });
      pos.push(s.x, s.y, s.z, nearest.x, nearest.y, nearest.z);
    });
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={C_VIOLET} transparent opacity={0.22} />
    </lineSegments>
  );
}

function MainNodes() {
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    pulseRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.scale.setScalar(1 + Math.sin(t * 1.4 + i * 0.8) * 0.12);
    });
  });

  return (
    <>
      {ROUTE_NODES.map((n, i) => (
        <group key={n.label} position={[n.x, n.y, n.z]}>
          {/* Halo pulsante */}
          <mesh ref={(el) => { pulseRefs.current[i] = el; }}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial
              color={n.color}
              emissive={n.color}
              emissiveIntensity={0.4}
              transparent
              opacity={0.12}
              depthWrite={false}
            />
          </mesh>
          {/* Nodo principal */}
          <mesh>
            <sphereGeometry args={[0.10, 16, 16]} />
            <meshStandardMaterial
              color={n.color}
              emissive={n.color}
              emissiveIntensity={1.4}
              roughness={0.05}
              metalness={0.9}
            />
          </mesh>
          <Html distanceFactor={9} occlude={false} style={{ pointerEvents: "none" }}>
            <span
              style={{
                fontSize: "8px",
                fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.20em",
                textTransform: "uppercase",
                color: n.color === C_AMBER ? "#F5B942" : n.color === C_VIOLET ? "#A89CFF" : "#72CBFF",
                whiteSpace: "nowrap",
                textShadow: `0 0 12px ${n.color}80`,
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

function ScatterNodes() {
  return (
    <>
      {SCATTER_NODES.map((n, i) => (
        <mesh key={i} position={[n.x, n.y, n.z]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial
            color={C_VIOLET}
            emissive={C_VIOLET}
            emissiveIntensity={0.9}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 70;

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 8.0;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.0;
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.018} color={C_ELECTRIC} transparent opacity={0.30} sizeAttenuation />
    </points>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 0.15 - groupRef.current.rotation.y) * 0.03;
    groupRef.current.rotation.x += (-mouse.y * 0.08 - groupRef.current.rotation.x) * 0.03;
  });

  return (
    <>
      <ambientLight intensity={0.10} />
      <pointLight position={[0, 3, 3]}  intensity={2.0} color={C_ELECTRIC} />
      <pointLight position={[0, -2, -2]} intensity={0.8} color={C_VIOLET} />
      <pointLight position={[3.5, 0, 0]} intensity={0.6} color={C_AMBER} />
      <group ref={groupRef}>
        <RouteSpline />
        <ScatterLines />
        <ScatterNodes />
        <MainNodes />
        <Particles />
      </group>
    </>
  );
}

export default function EvidenceScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.8, 6.5], fov: 52 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
