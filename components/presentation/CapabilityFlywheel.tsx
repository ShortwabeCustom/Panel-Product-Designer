"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { ModalOverlay } from "./ModalOverlay";
import {
  capabilityBlocks,
  capacidades,
  flywheelNodes,
  researchCards,
} from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

const FLYWHEEL_RADIUS = 110;

export const CapabilityFlywheel = forwardRef<HTMLElement, Props>(
  function CapabilityFlywheel({ index, total }, ref) {
    const [openBlockId, setOpenBlockId] = useState<string | null>(null);
    const [openResearchId, setOpenResearchId] = useState<string | null>(null);

    const openBlock =
      capabilityBlocks.find((block) => block.id === openBlockId) ?? null;
    const openResearch =
      researchCards.find((card) => card.id === openResearchId) ?? null;

    return (
      <Section
        ref={ref}
        id="capacidades"
        index={index}
        total={total}
        eyebrow={capacidades.eyebrow}
        title={capacidades.headline}
        subtitle={capacidades.subheadline}
      >
        {/* flywheel + capability blocks side-by-side */}
        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-7 lg:gap-8 mb-10"
        >
          {/* Flywheel */}
          <motion.div
            variants={fadeUp}
            className="surface rounded-2xl p-7 flex flex-col items-center justify-center min-h-[340px] relative overflow-hidden min-w-0"
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-radial-glow opacity-50"
            />

            <div className="relative aspect-square w-full max-w-[280px]">
              <svg viewBox="-140 -140 280 280" className="absolute inset-0 h-full w-full">
                {/* outer ring */}
                <motion.circle
                  cx={0}
                  cy={0}
                  r={FLYWHEEL_RADIUS}
                  fill="none"
                  stroke="rgba(91,185,255,0.4)"
                  strokeWidth={1}
                  strokeDasharray="3 6"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1.2 }}
                />

                {/* arrows on the ring */}
                {flywheelNodes.map((_, i) => {
                  const a1 = (i / flywheelNodes.length) * 360 - 90;
                  const a2 = ((i + 1) / flywheelNodes.length) * 360 - 90;
                  const r1 = (a1 * Math.PI) / 180;
                  const r2 = (a2 * Math.PI) / 180;
                  const x1 = Math.cos(r1) * FLYWHEEL_RADIUS;
                  const y1 = Math.sin(r1) * FLYWHEEL_RADIUS;
                  const x2 = Math.cos(r2) * FLYWHEEL_RADIUS;
                  const y2 = Math.sin(r2) * FLYWHEEL_RADIUS;
                  return (
                    <motion.path
                      key={i}
                      d={`M ${x1} ${y1} A ${FLYWHEEL_RADIUS} ${FLYWHEEL_RADIUS} 0 0 1 ${x2} ${y2}`}
                      fill="none"
                      stroke="url(#fly-grad)"
                      strokeWidth={2}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    />
                  );
                })}

                {/* nodes */}
                {flywheelNodes.map((n, i) => {
                  const a = (i / flywheelNodes.length) * 360 - 90;
                  const rad = (a * Math.PI) / 180;
                  const x = Math.cos(rad) * FLYWHEEL_RADIUS;
                  const y = Math.sin(rad) * FLYWHEEL_RADIUS;
                  return (
                    <motion.circle
                      key={n.id}
                      cx={x}
                      cy={y}
                      r={5}
                      fill="#5BB9FF"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT}
                      transition={{ delay: 0.4 + i * 0.08 }}
                    />
                  );
                })}

                <text
                  x={0}
                  y={-2}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#AAB4C4"
                  style={{ letterSpacing: "0.25em", textTransform: "uppercase" }}
                >
                  Capability
                </text>
                <text
                  x={0}
                  y={14}
                  textAnchor="middle"
                  fontSize="13"
                  fill="#F5F7FA"
                  fontWeight={500}
                >
                  Flywheel
                </text>

                <defs>
                  <linearGradient id="fly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5BB9FF" />
                    <stop offset="100%" stopColor="#8C7BFF" />
                  </linearGradient>
                </defs>
              </svg>

              {/* node labels */}
              {flywheelNodes.map((n, i) => {
                const a = (i / flywheelNodes.length) * 360 - 90;
                const rad = (a * Math.PI) / 180;
                const r = FLYWHEEL_RADIUS + 22;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                const tx =
                  Math.cos(rad) > 0.1
                    ? "0"
                    : Math.cos(rad) < -0.1
                    ? "-100%"
                    : "-50%";
                return (
                  <div
                    key={`l-${n.id}`}
                    className="absolute text-[9px] uppercase tracking-[0.18em] text-fog-200 whitespace-nowrap"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: `translate(${tx}, -50%)`,
                    }}
                  >
                    {n.label}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* capability blocks */}
          <motion.div
            variants={stagger(0.12, 0.12)}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 min-w-0"
          >
            {capabilityBlocks.map((block) => (
              <motion.article
                key={block.id}
                variants={fadeUp}
                className="relative rounded-2xl surface p-6 lg:p-7 overflow-hidden flex flex-col"
              >
                <div
                  aria-hidden
                  className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-violet-accent/10 blur-3xl"
                />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-electric-400">
                      {block.eyebrow}
                    </span>
                    <span className="h-px flex-1 bg-fog-500/20" />
                  </div>

                  <h3 className="font-display text-display-sm text-fog-50 mb-4 leading-tight">
                    {block.title}
                  </h3>

                  <p className="line-clamp-2 text-base text-fog-200 leading-snug mb-5">
                    {block.what}
                  </p>

                  {block.bullets && (
                    <ul className="flex flex-wrap gap-1.5 mb-6">
                      {block.bullets.map((b) => (
                        <li
                          key={b}
                          className="text-[10px] uppercase tracking-[0.18em] text-fog-300 px-2 py-1 rounded-full hairline bg-ink-700/40"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                      onClick={() => setOpenBlockId(block.id)}
                      className="text-[11px] uppercase tracking-[0.18em] text-fog-400 hover:text-electric-400 transition"
                    >
                      Ver detalle →
                    </button>
                    {block.href && (
                      <a
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-electric-400 hover:text-electric-500"
                      >
                        {block.cta}
                        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>

        {/* research cards */}
        <motion.div
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-electric-400">
              8C
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-fog-300">
              Investigaciones que ampliaron la visión
            </span>
            <span className="h-px flex-1 bg-fog-500/15" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {researchCards.map((card) => (
              <article
                key={card.id}
                className="group relative rounded-xl surface p-5 lg:p-6 hover:shadow-glow-blue transition flex items-center gap-5"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-400 mb-2">
                    Figma · UX Research
                  </p>
                  <h4 className="font-display text-lg text-fog-50 mb-2 leading-tight">
                    {card.title}
                  </h4>
                  <p className="line-clamp-2 text-sm text-fog-200 leading-snug mb-4">
                    {card.what}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                      onClick={() => setOpenResearchId(card.id)}
                      className="text-[11px] uppercase tracking-[0.18em] text-fog-400 hover:text-electric-400 transition"
                    >
                      Qué cambió →
                    </button>
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-electric-400 hover:text-electric-500"
                    >
                      {card.cta}
                      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
                <span className="h-9 w-9 rounded-full hairline flex-shrink-0 flex items-center justify-center text-fog-300">
                  ↗
                </span>
              </article>
            ))}
          </motion.div>
        </motion.div>

        <ModalOverlay
          open={!!openBlock}
          onClose={() => setOpenBlockId(null)}
          eyebrow={openBlock?.eyebrow}
          title={openBlock?.title}
        >
          <p className="mb-3 text-fog-200">{openBlock?.changed}</p>
          <p className="text-fog-100">{openBlock?.enables}</p>
        </ModalOverlay>

        <ModalOverlay
          open={!!openResearch}
          onClose={() => setOpenResearchId(null)}
          eyebrow="Cambio de criterio"
          title={openResearch?.title}
        >
          <p className="mb-3 text-fog-200">{openResearch?.changed}</p>
          {openResearch?.href && (
            <a
              href={openResearch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-electric-400 hover:text-electric-500"
            >
              Ver investigación ↗
            </a>
          )}
        </ModalOverlay>
      </Section>
    );
  }
);
