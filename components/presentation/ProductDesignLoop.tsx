"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Section } from "./Section";
import { loopSteps, modelo } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";
import { useThreePerformance } from "@/lib/use-three-performance";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

const LoopScene3D = dynamic(() => import("@/components/three/LoopScene3D"), {
  ssr: false,
  loading: () => null,
});

const RADIUS = 220;

// Fallback SVG para reduced-motion / mobile
function LoopFallback() {
  return (
    <div className="relative aspect-square w-full max-w-[480px] mx-auto min-w-0">
      <svg viewBox="-280 -280 560 560" className="absolute inset-0 h-full w-full">
        <circle cx={0} cy={0} r={RADIUS} fill="none" stroke="url(#loop-grad-fb)" strokeWidth={1.2} strokeDasharray="2 6" />
        <circle cx={0} cy={0} r={RADIUS * 0.65} fill="none" stroke="rgba(170,180,196,0.06)" />
        {loopSteps.map((step, i) => {
          const angle = (i / loopSteps.length) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * RADIUS;
          const y = Math.sin(rad) * RADIUS;
          return (
            <g key={step.id}>
              <circle cx={x} cy={y} r={7} fill="#101624" stroke="#5BB9FF" strokeWidth={1.5} />
              <circle cx={x} cy={y} r={2.5} fill="#5BB9FF" />
            </g>
          );
        })}
        <text x={0} y={-10} textAnchor="middle" fontSize="10" fill="#AAB4C4" style={{ letterSpacing: "0.3em", textTransform: "uppercase" }}>Sistema continuo</text>
        <text x={0} y={14} textAnchor="middle" fontSize="16" fill="#F5F7FA" fontWeight={500}>Evidencia → Impacto</text>
        <defs>
          <linearGradient id="loop-grad-fb" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5BB9FF" />
            <stop offset="100%" stopColor="#8C7BFF" />
          </linearGradient>
        </defs>
      </svg>
      {loopSteps.map((step, i) => {
        const angle = (i / loopSteps.length) * 360 - 90;
        const rad = (angle * Math.PI) / 180;
        const r = RADIUS + 30;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        const tx = Math.cos(rad) > 0.1 ? "0" : Math.cos(rad) < -0.1 ? "-100%" : "-50%";
        return (
          <div
            key={`label-${step.id}`}
            className="absolute text-[10px] uppercase tracking-[0.18em] text-fog-300"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: `translate(${tx}, -50%)` }}
          >
            <span className="font-mono text-fog-500 mr-2">{String(i + 1).padStart(2, "0")}</span>
            {step.label}
          </div>
        );
      })}
    </div>
  );
}

export const ProductDesignLoop = forwardRef<HTMLElement, Props>(
  function ProductDesignLoop({ index, total }, ref) {
    const perf = useThreePerformance();
    const show3D = perf !== "none";

    return (
      <Section
        ref={ref}
        id="modelo"
        index={index}
        total={total}
        eyebrow={modelo.eyebrow}
        title={modelo.headline[0]}
        subtitle={modelo.subheadline}
      >
        <motion.div
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center"
        >
          {/* Diagrama — 3D o SVG fallback */}
          <motion.div variants={fadeUp}>
            {show3D ? (
              <div className="relative aspect-square w-full max-w-[480px] mx-auto min-w-0">
                {/* Labels de pasos sobre el canvas */}
                <div className="absolute inset-0 pointer-events-none">
                  {loopSteps.map((step, i) => {
                    const angle = (i / loopSteps.length) * 360 - 90;
                    const rad = (angle * Math.PI) / 180;
                    const r = 47; // % desde centro
                    const xPct = 50 + Math.cos(rad) * r;
                    const yPct = 50 + Math.sin(rad) * r;
                    const anchor = Math.cos(rad) > 0.15 ? "left" : Math.cos(rad) < -0.15 ? "right" : "center";
                    return (
                      <div
                        key={step.id}
                        className="absolute text-[9px] uppercase tracking-[0.16em] text-fog-400"
                        style={{
                          left: `${xPct}%`,
                          top: `${yPct}%`,
                          transform: `translate(${anchor === "left" ? "4px" : anchor === "right" ? "calc(-100% - 4px)" : "-50%"}, -50%)`,
                        }}
                      >
                        <span className="font-mono text-fog-600 mr-1">{String(i + 1).padStart(2, "0")}</span>
                        {step.label}
                      </div>
                    );
                  })}
                </div>
                <LoopScene3D />
              </div>
            ) : (
              <LoopFallback />
            )}
          </motion.div>

          {/* Columna derecha */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="space-y-6 min-w-0"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric-400 mb-3">
                Tres principios
              </p>
              <ul className="space-y-3">
                {[
                  "Diseño decisiones, no sólo pantallas.",
                  "La evidencia debe convertirse en acción.",
                  "Medir, validar, iterar — cierra el ciclo.",
                ].map((line, i) => (
                  <li key={line} className="font-display text-display-sm text-fog-50 leading-tight">
                    <span className="font-mono text-xs text-fog-500 align-top mr-3">0{i + 1}</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hairline rounded-lg bg-ink-800/50 p-4 mt-4">
              <p className="text-sm text-fog-300">
                El producto evoluciona porque cada hallazgo encuentra su lugar en el ciclo.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Section>
    );
  }
);
