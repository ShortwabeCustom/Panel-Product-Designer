"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// 8 floating evidence planes — scattered in 3D space
const FRAMES = [
  { x: -2.2, y:  0.55, z: -0.6, ry:  0.12, rz:  0.04, label: "CAMPO 01", color: "#5BB9FF" },
  { x: -0.6, y:  1.05, z:  0.2, ry: -0.08, rz: -0.05, label: "CAMPO 02", color: "#8C7BFF" },
  { x:  1.1, y:  0.60, z: -0.9, ry: -0.15, rz:  0.03, label: "CAMPO 03", color: "#F2B544" },
  { x:  2.6, y:  0.10, z:  0.3, ry: -0.20, rz: -0.04, label: "CAMPO 04", color: "#6CE3B0" },
  { x: -1.8, y: -0.80, z:  0.4, ry:  0.10, rz:  0.06, label: "CAMPO 05", color: "#5BB9FF" },
  { x:  0.2, y: -0.75, z: -0.5, ry: -0.05, rz:  0.05, label: "CAMPO 06", color: "#8C7BFF" },
  { x:  1.8, y: -0.90, z:  0.6, ry: -0.12, rz: -0.03, label: "CAMPO 07", color: "#F2B544" },
  { x: -0.4, y:  0.20, z: -1.4, ry:  0.06, rz: -0.06, label: "CAMPO 08", color: "#6CE3B0" },
] as const;

function makePlaceholderTexture(label: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  // Dark background gradient
  const bg = ctx.createLinearGradient(0, 0, 480, 320);
  bg.addColorStop(0, "#0D1220");
  bg.addColorStop(1, "#070A12");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 480, 320);

  // Subtle grid
  ctx.strokeStyle = color + "1A";
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= 480; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 320); ctx.stroke();
  }
  for (let y = 0; y <= 320; y += 48) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(480, y); ctx.stroke();
  }

  // Outer frame border
  ctx.strokeStyle = color + "55";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(12, 12, 456, 296);

  // Header bar
  ctx.fillStyle = color + "12";
  ctx.fillRect(12, 12, 456, 38);

  // Header text
  ctx.font = "bold 10px 'Courier New', Courier, monospace";
  ctx.fillStyle = color + "DD";
  ctx.fillText("EVIDENCIA DE CAMPO", 24, 34);
  ctx.font = "10px 'Courier New', Courier, monospace";
  ctx.fillStyle = color + "66";
  ctx.fillText(label, 348, 34);

  // Research annotation circles
  const marks: [number, number][] = [
    [200, 120], [290, 175], [350, 230], [175, 245], [265, 140], [310, 105],
  ];
  marks.forEach(([mx, my]) => {
    ctx.beginPath();
    ctx.arc(mx, my, 4, 0, Math.PI * 2);
    ctx.fillStyle = color + "55";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx, my, 11, 0, Math.PI * 2);
    ctx.strokeStyle = color + "22";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  });

  // Connecting lines between marks
  for (let i = 0; i < marks.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(marks[i][0], marks[i][1]);
    ctx.lineTo(marks[i + 1][0], marks[i + 1][1]);
    ctx.strokeStyle = color + "18";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Large faint circle — fieldwork context
  ctx.beginPath();
  ctx.arc(72, 205, 68, 0, Math.PI * 2);
  ctx.strokeStyle = color + "20";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(72, 205, 38, 0, Math.PI * 2);
  ctx.strokeStyle = color + "14";
  ctx.stroke();

  // CRT scan lines
  for (let y = 0; y < 320; y += 3) {
    ctx.fillStyle = "rgba(0,0,0,0.055)";
    ctx.fillRect(0, y, 480, 1.5);
  }

  // Corner stamp
  ctx.save();
  ctx.translate(442, 292);
  ctx.rotate(-0.45);
  ctx.font = "bold 8px 'Courier New'";
  ctx.fillStyle = color + "3A";
  ctx.fillText("PAX/GIC", -18, 0);
  ctx.restore();

  return new THREE.CanvasTexture(canvas);
}

interface PlaneProps {
  cfg: (typeof FRAMES)[number];
  index: number;
  imagePath: string;
}

function EvidencePlane({ cfg, index, imagePath }: PlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const baseY = cfg.y;

  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;

    const placeholder = makePlaceholderTexture(cfg.label, cfg.color);
    mat.map = placeholder;
    mat.needsUpdate = true;

    const loader = new THREE.TextureLoader();
    loader.load(imagePath, (t) => {
      if (!matRef.current) { t.dispose(); return; }
      t.colorSpace = THREE.SRGBColorSpace;
      matRef.current.map = t;
      matRef.current.needsUpdate = true;
      placeholder.dispose();
    });
  // cfg and imagePath are constant per plane instance
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    meshRef.current.position.y = baseY + Math.sin(t * 0.35 + index * 1.3) * 0.09;
    meshRef.current.rotation.z = cfg.rz + Math.sin(t * 0.28 + index * 0.85) * 0.01;
  });

  return (
    <mesh
      ref={meshRef}
      position={[cfg.x, cfg.y, cfg.z]}
      rotation={[0, cfg.ry, cfg.rz]}
    >
      <planeGeometry args={[1.9, 1.27]} />
      <meshBasicMaterial ref={matRef} color="#101624" toneMapped={false} />
    </mesh>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 0.18 - groupRef.current.rotation.y) * 0.025;
    groupRef.current.rotation.x += (-mouse.y * 0.10 - groupRef.current.rotation.x) * 0.025;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 4, 5]}  intensity={1.2} color="#5BB9FF" />
      <pointLight position={[2, -2, 2]} intensity={0.45} color="#8C7BFF" />
      <group ref={groupRef}>
        {FRAMES.map((cfg, i) => (
          <EvidencePlane
            key={cfg.label}
            cfg={cfg}
            index={i}
            imagePath={`/evidence-gallery/campo-0${i + 1}.jpg`}
          />
        ))}
      </group>
    </>
  );
}

export default function EvidenceGallery3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 52 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
