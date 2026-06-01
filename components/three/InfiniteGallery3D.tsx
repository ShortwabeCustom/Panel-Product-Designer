"use client";

import type React from "react";
import { useRef, useMemo, useCallback, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// ─── Types ────────────────────────────────────────────────────────────────────

type ImageItem = string | { src: string; alt?: string };

interface FadeSettings {
  fadeIn:  { start: number; end: number };
  fadeOut: { start: number; end: number };
}

interface BlurSettings {
  blurIn:  { start: number; end: number };
  blurOut: { start: number; end: number };
  maxBlur: number;
}

interface InfiniteGalleryProps {
  images:        ImageItem[];
  speed?:        number;
  visibleCount?: number;
  fadeSettings?: FadeSettings;
  blurSettings?: BlurSettings;
  className?:    string;
  style?:        React.CSSProperties;
}

interface PlaneData {
  index:      number;
  z:          number;
  imageIndex: number;
  x:          number;
  y:          number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_DEPTH_RANGE   = 50;
const MAX_HORIZONTAL_OFFSET = 8;
const MAX_VERTICAL_OFFSET   = 8;

// ─── Cloth shader material ────────────────────────────────────────────────────

const createClothMaterial = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      map:         { value: null },
      opacity:     { value: 1.0 },
      blurAmount:  { value: 0.0 },
      scrollForce: { value: 0.0 },
      time:        { value: 0.0 },
      isHovered:   { value: 0.0 },
    },
    vertexShader: `
      uniform float scrollForce;
      uniform float time;
      uniform float isHovered;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        float curveIntensity    = scrollForce * 0.3;
        float distFromCenter    = length(pos.xy);
        float curve             = distFromCenter * distFromCenter * curveIntensity;
        float ripple1           = sin(pos.x * 2.0 + scrollForce * 3.0) * 0.02;
        float ripple2           = sin(pos.y * 2.5 + scrollForce * 2.0) * 0.015;
        float clothEffect       = (ripple1 + ripple2) * abs(curveIntensity) * 2.0;

        float flagWave = 0.0;
        if (isHovered > 0.5) {
          float wavePhase     = pos.x * 3.0 + time * 8.0;
          float dampening     = smoothstep(-0.5, 0.5, pos.x);
          flagWave            = sin(wavePhase) * 0.1 * dampening;
          flagWave           += sin(pos.x * 5.0 + time * 12.0) * 0.03 * dampening;
        }

        pos.z -= (curve + clothEffect + flagWave);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform float opacity;
      uniform float blurAmount;
      uniform float scrollForce;
      varying vec2 vUv;

      void main() {
        vec4 color = texture2D(map, vUv);

        if (blurAmount > 0.0) {
          vec2 texelSize = 1.0 / vec2(textureSize(map, 0));
          vec4 blurred   = vec4(0.0);
          float total    = 0.0;
          for (float x = -2.0; x <= 2.0; x += 1.0) {
            for (float y = -2.0; y <= 2.0; y += 1.0) {
              vec2  offset = vec2(x, y) * texelSize * blurAmount;
              float weight = 1.0 / (1.0 + length(vec2(x, y)));
              blurred += texture2D(map, vUv + offset) * weight;
              total   += weight;
            }
          }
          color = blurred / total;
        }

        color.rgb += vec3(abs(scrollForce) * 0.05 * 0.1);
        gl_FragColor = vec4(color.rgb, color.a * opacity);
      }
    `,
  });

// ─── ImagePlane ───────────────────────────────────────────────────────────────

function ImagePlane({
  texture,
  position,
  scale,
  material,
}: {
  texture:  THREE.Texture;
  position: [number, number, number];
  scale:    [number, number, number];
  material: THREE.ShaderMaterial;
}) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (material && texture) material.uniforms.map.value = texture;
  }, [material, texture]);

  useEffect(() => {
    if (material?.uniforms) material.uniforms.isHovered.value = hovered ? 1.0 : 0.0;
  }, [material, hovered]);

  return (
    <mesh
      position={position}
      scale={scale}
      material={material}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <planeGeometry args={[1, 1, 32, 32]} />
    </mesh>
  );
}

// ─── GalleryScene ─────────────────────────────────────────────────────────────

function GalleryScene({
  images,
  speed        = 1,
  visibleCount = 8,
  fadeSettings = {
    fadeIn:  { start: 0.05, end: 0.15 },
    fadeOut: { start: 0.85, end: 0.95 },
  },
  blurSettings = {
    blurIn:  { start: 0.0, end: 0.1 },
    blurOut: { start: 0.9, end: 1.0 },
    maxBlur: 3.0,
  },
}: Omit<InfiniteGalleryProps, "className" | "style">) {
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [autoPlay, setAutoPlay]             = useState(true);
  const lastInteraction                     = useRef(Date.now());

  const normalizedImages = useMemo(
    () => images.map((img) => (typeof img === "string" ? { src: img, alt: "" } : img)),
    [images]
  );

  const textures  = useTexture(normalizedImages.map((img) => img.src));
  const materials = useMemo(
    () => Array.from({ length: visibleCount }, () => createClothMaterial()),
    [visibleCount]
  );

  // Golden-angle spatial scatter
  const spatialPositions = useMemo(() => {
    return Array.from({ length: visibleCount }, (_, i) => {
      const hAngle  = (i * 2.618) % (Math.PI * 2);
      const vAngle  = (i * 1.618 + Math.PI / 3) % (Math.PI * 2);
      const hRadius = (i % 3) * 1.2;
      const vRadius = ((i + 1) % 4) * 0.8;
      return {
        x: (Math.sin(hAngle) * hRadius * MAX_HORIZONTAL_OFFSET) / 3,
        y: (Math.cos(vAngle) * vRadius * MAX_VERTICAL_OFFSET)   / 4,
      };
    });
  }, [visibleCount]);

  const totalImages = normalizedImages.length;
  const depthRange  = DEFAULT_DEPTH_RANGE;

  const planesData = useRef<PlaneData[]>(
    Array.from({ length: visibleCount }, (_, i) => ({
      index:      i,
      z:          (depthRange / visibleCount) * i,
      imageIndex: i % totalImages,
      x:          spatialPositions[i]?.x ?? 0,
      y:          spatialPositions[i]?.y ?? 0,
    }))
  );

  // Wheel / keyboard handlers
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      setScrollVelocity((v) => v + e.deltaY * 0.01 * speed);
      setAutoPlay(false);
      lastInteraction.current = Date.now();
    },
    [speed]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        setScrollVelocity((v) => v - 2 * speed);
        setAutoPlay(false);
        lastInteraction.current = Date.now();
      } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        setScrollVelocity((v) => v + 2 * speed);
        setAutoPlay(false);
        lastInteraction.current = Date.now();
      }
    },
    [speed]
  );

  useEffect(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      canvas.removeEventListener("wheel", handleWheel);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleWheel, handleKeyDown]);

  // Auto-play resumes after 3 s idle
  useEffect(() => {
    const id = setInterval(() => {
      if (Date.now() - lastInteraction.current > 3000) setAutoPlay(true);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useFrame((state, delta) => {
    if (autoPlay) setScrollVelocity((v) => v + 0.3 * delta);
    setScrollVelocity((v) => v * 0.95);

    const time = state.clock.getElapsedTime();
    materials.forEach((mat) => {
      if (!mat?.uniforms) return;
      mat.uniforms.time.value        = time;
      mat.uniforms.scrollForce.value = scrollVelocity;
    });

    const imageAdvance = visibleCount % totalImages || totalImages;

    planesData.current.forEach((plane, i) => {
      let newZ          = plane.z + scrollVelocity * delta * 10;
      let wrapsForward  = 0;
      let wrapsBackward = 0;

      if (newZ >= depthRange) {
        wrapsForward = Math.floor(newZ / depthRange);
        newZ -= depthRange * wrapsForward;
      } else if (newZ < 0) {
        wrapsBackward = Math.ceil(-newZ / depthRange);
        newZ += depthRange * wrapsBackward;
      }

      if (wrapsForward > 0)
        plane.imageIndex = (plane.imageIndex + wrapsForward * imageAdvance) % totalImages;
      if (wrapsBackward > 0) {
        const step = plane.imageIndex - wrapsBackward * imageAdvance;
        plane.imageIndex = ((step % totalImages) + totalImages) % totalImages;
      }

      plane.z = ((newZ % depthRange) + depthRange) % depthRange;
      plane.x = spatialPositions[i]?.x ?? 0;
      plane.y = spatialPositions[i]?.y ?? 0;

      const np = plane.z / depthRange;

      // Opacity fade
      let opacity = 1;
      if (np < fadeSettings.fadeIn.start) {
        opacity = 0;
      } else if (np <= fadeSettings.fadeIn.end) {
        opacity = (np - fadeSettings.fadeIn.start) / (fadeSettings.fadeIn.end - fadeSettings.fadeIn.start);
      } else if (np >= fadeSettings.fadeOut.start && np <= fadeSettings.fadeOut.end) {
        opacity = 1 - (np - fadeSettings.fadeOut.start) / (fadeSettings.fadeOut.end - fadeSettings.fadeOut.start);
      } else if (np > fadeSettings.fadeOut.end) {
        opacity = 0;
      }

      // Blur
      let blur = 0;
      if (np < blurSettings.blurIn.start) {
        blur = blurSettings.maxBlur;
      } else if (np <= blurSettings.blurIn.end) {
        blur = blurSettings.maxBlur * (1 - (np - blurSettings.blurIn.start) / (blurSettings.blurIn.end - blurSettings.blurIn.start));
      } else if (np >= blurSettings.blurOut.start && np <= blurSettings.blurOut.end) {
        blur = blurSettings.maxBlur * ((np - blurSettings.blurOut.start) / (blurSettings.blurOut.end - blurSettings.blurOut.start));
      } else if (np > blurSettings.blurOut.end) {
        blur = blurSettings.maxBlur;
      }

      const mat = materials[i];
      if (mat?.uniforms) {
        mat.uniforms.opacity.value    = Math.max(0, Math.min(1, opacity));
        mat.uniforms.blurAmount.value = Math.max(0, Math.min(blurSettings.maxBlur, blur));
      }
    });
  });

  if (normalizedImages.length === 0) return null;

  return (
    <>
      {planesData.current.map((plane, i) => {
        const texture  = Array.isArray(textures) ? textures[plane.imageIndex] : textures;
        const material = materials[i];
        if (!texture || !material) return null;

        const img    = texture.image as HTMLImageElement | null;
        const aspect = img && img.width && img.height ? img.width / img.height : 1.5;
        const scale: [number, number, number] =
          aspect > 1 ? [2 * aspect, 2, 1] : [2, 2 / aspect, 1];

        return (
          <ImagePlane
            key={plane.index}
            texture={texture}
            position={[plane.x, plane.y, plane.z - depthRange / 2]}
            scale={scale}
            material={material}
          />
        );
      })}
    </>
  );
}

// ─── Fallback (no WebGL) ──────────────────────────────────────────────────────

function FallbackGallery({ images }: { images: ImageItem[] }) {
  const imgs = images.map((img) => (typeof img === "string" ? { src: img, alt: "" } : img));
  return (
    <div className="grid grid-cols-3 gap-2 h-full p-2 overflow-hidden">
      {imgs.map((img, i) => (
        <img key={i} src={img.src} alt={img.alt} className="w-full h-full object-cover rounded-lg" />
      ))}
    </div>
  );
}

// ─── Public export ────────────────────────────────────────────────────────────

const EVIDENCE_IMAGES = [
  "/evidence-gallery/foto-1.png",
  "/evidence-gallery/foto-2.png",
  "/evidence-gallery/foto-3.png",
  "/evidence-gallery/foto-4.png",
  "/evidence-gallery/foto-5.png",
  "/evidence-gallery/foto-6.png",
];

export default function InfiniteGallery3D({
  className = "h-full w-full",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk) {
    return (
      <div className={className} style={style}>
        <FallbackGallery images={EVIDENCE_IMAGES} />
      </div>
    );
  }

  return (
    <div className={className} style={style}>
      <Canvas
        camera={{ position: [0, 0, 0], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <GalleryScene
          images={EVIDENCE_IMAGES}
          speed={0.8}
          visibleCount={8}
          fadeSettings={{
            fadeIn:  { start: 0.05, end: 0.20 },
            fadeOut: { start: 0.80, end: 0.95 },
          }}
          blurSettings={{
            blurIn:  { start: 0.0, end: 0.08 },
            blurOut: { start: 0.88, end: 1.0 },
            maxBlur: 4.0,
          }}
        />
      </Canvas>
    </div>
  );
}
