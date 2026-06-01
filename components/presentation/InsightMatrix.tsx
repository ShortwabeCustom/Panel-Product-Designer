"use client";

import { forwardRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { ModalOverlay } from "./ModalOverlay";
import { hallazgos, insights } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

// ── Accent palette — one color per insight ───────────────────────────────────
const ACCENT = {
  "calidad-dato":    { color: "#5BB9FF", bg: "rgba(91,185,255,0.09)",   glow: "rgba(91,185,255,0.22)"   },
  "trazabilidad":    { color: "#8C7BFF", bg: "rgba(140,123,255,0.09)",  glow: "rgba(140,123,255,0.22)"  },
  "contactabilidad": { color: "#F2B544", bg: "rgba(242,181,68,0.09)",   glow: "rgba(242,181,68,0.22)"   },
  "incertidumbre":   { color: "#6CE3B0", bg: "rgba(108,227,176,0.09)",  glow: "rgba(108,227,176,0.22)"  },
} as const;

type InsightId = keyof typeof ACCENT;

// ── Short display copy (crisp, 1-line each) ───────────────────────────────────
const SHORT: Record<InsightId, { obs: string; dec: string }> = {
  "calidad-dato":    { obs: "El usuario compensa ambigüedad con criterio propio.",  dec: "Validar, contextualizar y priorizar antes de actuar." },
  "trazabilidad":    { obs: "El historial del caso vive entre herramientas.",        dec: "La línea de tiempo del caso como objeto del producto." },
  "contactabilidad": { obs: "Depende del cuándo, cómo y con qué contexto.",          dec: "Modelarla como capacidad medible, no como botón." },
  "incertidumbre":   { obs: "Confirmar lo ya cargado consume tiempo y energía.",     dec: "Señales de confianza, defaults y guías en el flujo." },
};

// ── Lazy-load 3D gallery (client-only) ───────────────────────────────────────
function GalleryLoader() {
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-full p-4 opacity-30">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="rounded-lg bg-ink-800 hairline animate-pulse" />
      ))}
    </div>
  );
}

const InfiniteGallery3D = dynamic(
  () => import("@/components/three/InfiniteGallery3D"),
  { ssr: false, loading: () => <GalleryLoader /> }
);

// ── Icon set — larger, accent-coloured ───────────────────────────────────────
function InsightIcon({ name, color }: { name: string; color: string }) {
  const sw = 1.75;
  switch (name) {
    case "data":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke={color} strokeWidth={sw} />
          <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" stroke={color} strokeWidth={sw} />
          <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" stroke={color} strokeWidth={sw} />
        </svg>
      );
    case "trace":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <circle cx="5"  cy="5"  r="2" stroke={color} strokeWidth={sw} />
          <circle cx="12" cy="12" r="2" stroke={color} strokeWidth={sw} />
          <circle cx="19" cy="19" r="2" stroke={color} strokeWidth={sw} />
          <path d="M6.5 6.5L10.5 10.5M13.5 13.5L17.5 17.5" stroke={color} strokeWidth={sw} />
        </svg>
      );
    case "signal":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <path d="M5 19c0-7.7 6.3-14 14-14" stroke={color} strokeWidth={sw} />
          <path d="M5 19c0-5.5 4.5-10 10-10" stroke={color} strokeWidth={sw} />
          <path d="M5 19c0-3.3 2.7-6 6-6"   stroke={color} strokeWidth={sw} />
          <circle cx="5" cy="19" r="1.5" fill={color} />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" stroke={color} strokeWidth={sw} />
          <path d="M9 12l2 2 4-4" stroke={color} strokeWidth={sw} />
        </svg>
      );
    default:
      return null;
  }
}

// ── Single insight card ────────────────────────────────────────────────────────
interface InsightCardProps {
  insight: (typeof insights)[number];
  index: number;
  onOpen: () => void;
}

function InsightCard({ insight, index, onOpen }: InsightCardProps) {
  const [hovered, setHovered] = useState(false);
  const id = insight.id as InsightId;
  const accent = ACCENT[id];
  const copy   = SHORT[id];

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group h-full"
    >
      {/* Hover glow ring */}
      <div
        className="absolute -inset-px rounded-2xl pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          boxShadow: `0 0 0 1px ${accent.color}38, 0 20px 56px -14px ${accent.glow}`,
        }}
      />

      <div
        className={cn(
          "relative rounded-2xl p-6 h-full flex flex-col transition-colors duration-300",
          "bg-ink-800/50 hairline",
          hovered && "bg-ink-800/80"
        )}
      >
        {/* ── Top row: icon + badge ── */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="h-14 w-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
            style={{
              background:  hovered ? accent.bg    : "rgba(16,22,36,0.8)",
              boxShadow:   hovered ? `0 0 28px ${accent.color}28` : "none",
            }}
          >
            <InsightIcon name={insight.icon} color={accent.color} />
          </div>
          <span
            className="font-mono text-[10px] tracking-[0.28em] uppercase mt-1"
            style={{ color: accent.color + "77" }}
          >
            H{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* ── Title ── */}
        <h3 className="font-display text-lg leading-tight text-fog-50 mb-4">
          {insight.title}
        </h3>

        {/* ── Señal observada ── */}
        <div className="mb-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fog-500 mb-1">
            Señal observada
          </p>
          <p className="text-sm text-fog-200 leading-snug">
            {copy.obs}
          </p>
        </div>

        {/* ── Arrow divider ── */}
        <div className="flex items-center gap-2 my-3">
          <div className="h-px flex-1 bg-fog-500/12" />
          <span className="text-[11px] transition-colors duration-300" style={{ color: accent.color }}>
            →
          </span>
          <div className="h-px flex-1" style={{ background: `${accent.color}22` }} />
        </div>

        {/* ── Decisión de producto ── */}
        <div className="flex-1">
          <p
            className="font-mono text-[9px] uppercase tracking-[0.22em] mb-1"
            style={{ color: accent.color + "99" }}
          >
            Decisión de producto
          </p>
          <p className="text-sm text-fog-100 leading-snug">
            {copy.dec}
          </p>
        </div>

        {/* ── CTA ── */}
        <button
          onClick={onOpen}
          className="mt-5 self-start text-[11px] uppercase tracking-[0.18em] text-fog-400 hover:text-electric-400 transition-colors duration-200"
        >
          Explorar →
        </button>
      </div>
    </motion.div>
  );
}

// ── Main section component ────────────────────────────────────────────────────
interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

export const InsightMatrix = forwardRef<HTMLElement, Props>(function InsightMatrix(
  { index, total },
  ref
) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = insights.find((ins) => ins.id === openId) ?? null;
  const openAccent = open ? ACCENT[open.id as InsightId] : null;

  return (
    <Section
      ref={ref}
      id="hallazgos"
      index={index}
      total={total}
      eyebrow={hallazgos.eyebrow}
      title={hallazgos.headline}
      subtitle={hallazgos.subheadline}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-14 items-start">

        {/* ── Left: 2×2 insight cards ── */}
        <div>
          <motion.div
            variants={stagger(0.06, 0.09)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {insights.map((insight, i) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                index={i}
                onOpen={() => setOpenId(insight.id)}
              />
            ))}
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-8 font-display text-display-sm text-gradient max-w-lg"
          >
            De observación → a decisión de producto.
          </motion.p>
        </div>

        {/* ── Right: 3D evidence gallery ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="hidden lg:flex flex-col gap-3"
        >
          <div
            className="relative rounded-2xl overflow-hidden hairline bg-ink-900/70"
            style={{ height: 390 }}
          >
            {/* Radial vignette */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 25%, rgba(7,10,18,0.82) 100%)",
              }}
            />
            <InfiniteGallery3D className="absolute inset-0 h-full w-full" />

            {/* Bottom label */}
            <p className="absolute bottom-3 left-0 right-0 text-center z-20 pointer-events-none font-mono text-[9px] uppercase tracking-[0.26em] text-fog-500">
              Evidencia de campo · PAX / GIC
            </p>
          </div>

          {/* Tag pills below gallery */}
          <div className="flex flex-wrap gap-2 px-1">
            {["Shadowing", "Entrevistas", "SRCC", "Bitácora", "Visor de Rutas"].map((tag) => (
              <span
                key={tag}
                className="text-[9px] uppercase tracking-[0.16em] text-fog-300 px-2.5 py-1 rounded-full hairline bg-ink-800/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Detail modal ── */}
      <ModalOverlay
        open={!!open}
        onClose={() => setOpenId(null)}
        eyebrow="Hallazgo clave"
        title={open?.title}
      >
        {openAccent && (
          <div
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full mb-4 font-mono text-[9px] uppercase tracking-[0.2em]"
            style={{
              background: openAccent.bg,
              color:      openAccent.color,
              border:     `1px solid ${openAccent.color}30`,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full flex-shrink-0"
              style={{ background: openAccent.color }}
            />
            {open?.id.replace(/-/g, " ")}
          </div>
        )}
        <p className="mb-3 text-fog-200 leading-relaxed">{open?.observation}</p>
        <p className="text-fog-100 leading-relaxed">{open?.opportunity}</p>
      </ModalOverlay>
    </Section>
  );
});
