"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { FloatingKeywordLayer } from "./FloatingKeywordLayer";
import { PaxDeviceModel } from "./PaxDeviceModel";
import { FloatingEvidenceTokens } from "./FloatingEvidenceTokens";
import { EvidenceCard } from "./EvidenceCard";
import { EvidenceRoutePath } from "./EvidenceRoutePath";
import { paxGicScene } from "@/data/presentationContent";
import type { PerfTier } from "@/lib/use-three-performance";

interface Props {
  onCardClick: (id: string) => void;
  perfTier: PerfTier;
}

// Connector line from a card side toward the device
function Connector({ side, color }: { side: "left" | "right"; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        top: "50%",
        [side === "left" ? "right" : "left"]: 0,
        height: 1,
        width: "100%",
        background: `linear-gradient(${side === "left" ? "to right" : "to left"}, transparent, ${color}40)`,
        transformOrigin: side === "left" ? "right" : "left",
        pointerEvents: "none",
      }}
    />
  );
}

export function PaxGicEvidenceScene({ onCardClick, perfTier }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const enableParallax = perfTier === "high" && !reduced;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 48, damping: 18 });
  const smoothY = useSpring(rawY, { stiffness: 48, damping: 18 });

  // Static zero values for non-parallax tiers
  const zeroX = useMotionValue(0);
  const zeroY = useMotionValue(0);
  const parallaxX = enableParallax ? smoothX : zeroX;
  const parallaxY = enableParallax ? smoothY : zeroY;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableParallax) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    rawY.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const { cards, keywords, route } = paxGicScene;

  const connectorColors = ["#5BB9FF", "#F2B544", "#8C7BFF", "#6CE3B0"];

  return (
    <div className="relative w-full">
      {/* ── Scene container ── */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ minHeight: 520 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Subtle inner radial bg for the scene */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(55% 70% at 50% 50%, rgba(46,156,255,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Background keywords layer */}
        <FloatingKeywordLayer
          keywords={keywords}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
        />

        {/* ── Main 3-col grid ── */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_220px_1fr] gap-5 lg:gap-7 items-center px-4 lg:px-6 py-8 lg:py-10">

          {/* Left cards — order-last on mobile (device first) */}
          <div className="flex flex-col gap-4 lg:gap-5 order-last lg:order-first relative">
            <EvidenceCard card={cards[0]} index={0} onClick={() => onCardClick(cards[0].id)} />
            <EvidenceCard card={cards[2]} index={2} onClick={() => onCardClick(cards[2].id)} />
            {/* Connector hint (desktop only) */}
            <div className="hidden lg:block absolute top-1/2 right-0 w-8 -translate-y-1/2">
              <Connector side="left" color={connectorColors[0]} />
            </div>
          </div>

          {/* Center: device + tokens */}
          <div
            className="relative flex items-center justify-center order-first lg:order-none"
            style={{ minHeight: 360 }}
          >
            {/* Token decorations — positioned relative to this column */}
            <FloatingEvidenceTokens
              parallaxX={parallaxX}
              parallaxY={parallaxY}
            />

            {/* Subtle ring behind device */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.2 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div
                style={{
                  width: 200,
                  height: 200,
                  borderRadius: "50%",
                  border: "1px solid rgba(91,185,255,0.06)",
                  boxShadow: "0 0 60px rgba(91,185,255,0.06)",
                }}
              />
            </motion.div>

            {/* PAX device */}
            <PaxDeviceModel
              parallaxX={parallaxX}
              parallaxY={parallaxY}
            />
          </div>

          {/* Right cards */}
          <div className="flex flex-col gap-4 lg:gap-5 order-last lg:order-last relative">
            <EvidenceCard card={cards[1]} index={1} onClick={() => onCardClick(cards[1].id)} />
            <EvidenceCard card={cards[3]} index={3} onClick={() => onCardClick(cards[3].id)} />
            {/* Connector hint (desktop only) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-8 -translate-y-1/2">
              <Connector side="right" color={connectorColors[1]} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Narrative route ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 rounded-xl hairline bg-ink-800/30 py-4 px-4"
      >
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-fog-500 text-center mb-3">
          Ruta narrativa · PAX / GIC
        </p>
        <EvidenceRoutePath route={route} />
      </motion.div>
    </div>
  );
}
