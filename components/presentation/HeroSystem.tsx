"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { fadeUp, stagger } from "@/lib/motion";
import { useThreePerformance } from "@/lib/use-three-performance";
import { hero } from "@/data/presentationContent";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onJump: (i: number) => void;
}

const HeroScene3D = dynamic(() => import("@/components/three/HeroScene3D"), {
  ssr: false,
  loading: () => null,
});

// Fallback SVG orbital para reduced-motion o mobile
function OrbitalFallback() {
  const ORBIT_RADII = [180, 260, 340];
  const layout = [
    { ring: 0, angle: -75 },
    { ring: 1, angle: -30 },
    { ring: 2, angle: 10 },
    { ring: 0, angle: 60 },
    { ring: 1, angle: 95 },
    { ring: 2, angle: -120 },
  ];
  const nodes = hero.orbits.map((node, i) => ({ ...node, ...layout[i] }));

  return (
    <div className="relative h-[min(82vh,780px)] w-[min(82vh,780px)]">
      {ORBIT_RADII.map((r) => (
        <div
          key={r}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fog-500/10"
          style={{ width: r * 2, height: r * 2 }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-16 w-16 rounded-full">
          <span className="absolute inset-0 rounded-full bg-electric-500/30 blur-2xl" />
          <span className="absolute inset-3 rounded-full bg-electric-400/70" />
          <span className="absolute inset-[40%] rounded-full bg-white" />
        </div>
      </div>
      {nodes.map((n, i) => {
        const r = ORBIT_RADII[n.ring];
        const rad = (n.angle * Math.PI) / 180;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <div
            key={n.id}
            className="absolute"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="flex items-center gap-2 rounded-full bg-ink-800/90 backdrop-blur px-3 py-1.5 border border-electric-400/30">
              <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-fog-100 whitespace-nowrap">
                {n.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const HeroSystem = forwardRef<HTMLElement, Props>(function HeroSystem(
  { onNext, onJump, total },
  ref
) {
  const perf = useThreePerformance();
  const show3D = perf !== "none";

  return (
    <section
      ref={ref}
      id="section-hero"
      aria-labelledby="heading-hero"
      className="relative min-h-[100dvh] w-full snap-start snap-always overflow-hidden flex flex-col"
    >
      {/* Fondo */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-50 mask-radial" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[80vmin] w-[80vmin] rounded-full bg-electric-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[50vmin] w-[50vmin] rounded-full bg-violet-accent/10 blur-3xl" />
      </div>

      {/* Sistema orbital — 3D en desktop, SVG en mobile/reduced */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[4vw] pointer-events-none"
      >
        {show3D ? (
          <div className="w-full h-full lg:w-[58vw] lg:h-full">
            <HeroScene3D />
          </div>
        ) : (
          <OrbitalFallback />
        )}
      </div>

      {/* Copy overlay — editorial, bottom-left */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 sm:px-10 lg:px-16 pb-16 lg:pb-20 pt-32">
        <motion.div
          variants={stagger(0.18, 0.1)}
          initial="hidden"
          animate="visible"
          className="max-w-6xl w-full"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 chip mb-6">
            <span className="chip-dot" />
            {hero.eyebrow}
          </motion.div>

          <motion.h1
            id="heading-hero"
            variants={fadeUp}
            className="font-display text-display-xl text-gradient mb-5 max-w-5xl"
          >
            {hero.headline[0]}
            <br />
            <span className="accent-gradient">{hero.headline[1]}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-body-lg text-fog-300 max-w-xl mb-10"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 items-start"
          >
            <button
              onClick={onNext}
              className="group inline-flex items-center gap-3 rounded-full bg-electric-500 hover:bg-electric-400 transition px-6 py-3 text-sm font-medium text-ink-950"
            >
              {hero.primaryCta}
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </button>
            <button
              onClick={() => onJump(total - 1)}
              className="group inline-flex items-center gap-3 rounded-full hairline bg-ink-800/40 px-6 py-3 text-sm font-medium text-fog-100 hover:text-white transition"
            >
              {hero.secondaryCta}
              <span aria-hidden className="text-fog-400">↓</span>
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-fog-500"
          >
            <span className="font-mono text-fog-300">{hero.signature}</span>
            <span className="h-px w-8 bg-fog-500/40" />
            <span>Product Designer · 2026</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="hidden lg:flex absolute bottom-8 right-12 z-10 items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-fog-500"
      >
        <kbd className="font-mono px-2 py-1 rounded border border-fog-500/20 bg-ink-800/60">↓</kbd>
        <span>Navegar</span>
      </motion.div>
    </section>
  );
});
