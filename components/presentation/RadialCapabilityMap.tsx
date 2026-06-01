"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { capabilities, quienSoy } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

const RADIUS = 180;

export const RadialCapabilityMap = forwardRef<HTMLElement, Props>(
  function RadialCapabilityMap({ index, total }, ref) {
    const [active, setActive] = useState<string>(capabilities[0].id);
    const current = capabilities.find((c) => c.id === active) ?? capabilities[0];

    return (
      <Section
        ref={ref}
        id="quien-soy"
        index={index}
        total={total}
        eyebrow={quienSoy.eyebrow}
        title={quienSoy.headline}
        subtitle={quienSoy.subheadline}
      >
        <motion.div
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center"
        >
          {/* radial diagram */}
          <motion.div
            variants={fadeUp}
            className="relative aspect-square w-full max-w-[460px] mx-auto min-w-0"
          >
            <svg
              viewBox="-260 -260 520 520"
              className="absolute inset-0 h-full w-full"
            >
              {/* concentric guides */}
              {[60, 120, 180, 240].map((r) => (
                <circle
                  key={r}
                  cx={0}
                  cy={0}
                  r={r}
                  fill="none"
                  stroke="rgba(170,180,196,0.07)"
                />
              ))}

              {/* axes */}
              {capabilities.map((cap) => {
                const rad = (cap.angle * Math.PI) / 180;
                const x = Math.cos(rad) * RADIUS;
                const y = Math.sin(rad) * RADIUS;
                const isActive = cap.id === active;
                return (
                  <line
                    key={`axis-${cap.id}`}
                    x1={0}
                    y1={0}
                    x2={x}
                    y2={y}
                    stroke={isActive ? "#5BB9FF" : "rgba(170,180,196,0.18)"}
                    strokeWidth={isActive ? 1.5 : 1}
                  />
                );
              })}

              {/* polygon */}
              <motion.polygon
                points={capabilities
                  .map((cap) => {
                    const rad = (cap.angle * Math.PI) / 180;
                    const x = Math.cos(rad) * RADIUS * 0.85;
                    const y = Math.sin(rad) * RADIUS * 0.85;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="rgba(46,156,255,0.10)"
                stroke="rgba(91,185,255,0.55)"
                strokeWidth={1.2}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* center */}
              <circle cx={0} cy={0} r={26} fill="#101624" stroke="rgba(170,180,196,0.18)" />
              <text
                x={0}
                y={4}
                textAnchor="middle"
                fontSize="10"
                fill="#AAB4C4"
                style={{ letterSpacing: "0.2em", textTransform: "uppercase" }}
              >
                ALEXIS
              </text>

              {/* nodes */}
              {capabilities.map((cap) => {
                const rad = (cap.angle * Math.PI) / 180;
                const x = Math.cos(rad) * RADIUS;
                const y = Math.sin(rad) * RADIUS;
                const isActive = cap.id === active;
                return (
                  <g key={cap.id}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 10 : 6}
                      fill={isActive ? "#5BB9FF" : "#1C2438"}
                      stroke={isActive ? "#5BB9FF" : "rgba(170,180,196,0.4)"}
                      strokeWidth={1.2}
                      style={{ transition: "all 250ms ease" }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* hover labels overlay */}
            {capabilities.map((cap) => {
              const rad = (cap.angle * Math.PI) / 180;
              const x = Math.cos(rad) * (RADIUS + 18);
              const y = Math.sin(rad) * (RADIUS + 18);
              const isActive = cap.id === active;
              const isLeft = x < -2;
              return (
                <button
                  key={`label-${cap.id}`}
                  onMouseEnter={() => setActive(cap.id)}
                  onFocus={() => setActive(cap.id)}
                  onClick={() => setActive(cap.id)}
                  aria-label={cap.label}
                  className={cn(
                    "absolute text-xs uppercase tracking-[0.16em] px-2 py-1 rounded transition",
                    isActive ? "text-fog-50" : "text-fog-400 hover:text-fog-100"
                  )}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: `translate(${isLeft ? "-100%" : "0"}, -50%)`,
                  }}
                >
                  {cap.label}
                </button>
              );
            })}
          </motion.div>

          {/* details */}
          <motion.div variants={fadeUp} className="space-y-4 min-w-0">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-electric-400">
              Capacidad activa
            </p>
            <motion.h3
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-display text-display-md text-fog-50"
            >
              {current.label}
            </motion.h3>
            <motion.p
              key={current.id + "-d"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-body-lg text-fog-300"
            >
              {current.micro}
            </motion.p>

            <ul className="grid grid-cols-2 gap-2 pt-6">
              {capabilities.map((cap) => (
                <li key={cap.id}>
                  <button
                    onMouseEnter={() => setActive(cap.id)}
                    onFocus={() => setActive(cap.id)}
                    onClick={() => setActive(cap.id)}
                    className={cn(
                      "w-full text-left rounded-lg px-3 py-2.5 text-sm transition border",
                      cap.id === active
                        ? "border-electric-400/60 bg-ink-700/60 text-fog-50"
                        : "border-fog-500/15 bg-ink-800/40 text-fog-300 hover:text-fog-100 hover:border-fog-500/30"
                    )}
                  >
                    {cap.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </Section>
    );
  }
);
