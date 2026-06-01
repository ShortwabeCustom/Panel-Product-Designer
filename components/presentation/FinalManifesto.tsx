"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Section } from "./Section";
import { cierre, comparison } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";
import { useThreePerformance } from "@/lib/use-three-performance";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

const ClosingScene3D = dynamic(() => import("@/components/three/ClosingScene3D"), {
  ssr: false,
  loading: () => null,
});

export const FinalManifesto = forwardRef<HTMLElement, Props>(function FinalManifesto(
  { index, total, onJump },
  ref
) {
  const perf = useThreePerformance();
  const show3D = perf !== "none";

  return (
    <Section
      ref={ref}
      id="cierre"
      index={index}
      total={total}
      eyebrow={cierre.eyebrow}
      title={cierre.headline}
      subtitle={cierre.subheadline}
    >
      {/* Comparativa editorial */}
      <motion.div
        variants={stagger(0.12, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="relative mb-14 rounded-2xl surface p-7 lg:p-10"
      >
        <motion.div variants={fadeUp}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <article className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-fog-500 mb-4">Desde</p>
              <h3 className="font-display text-display-sm text-fog-300 mb-5 leading-tight">
                {comparison.uxui.title}
              </h3>
              <ul className="space-y-2 text-fog-400">
                {comparison.uxui.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="h-px w-3 bg-fog-500/40 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="min-w-0 lg:border-l lg:border-electric-400/25 lg:pl-10">
              <div className="flex items-center justify-between mb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric-400">Hacia</p>
                <span className="text-electric-400 text-lg" aria-hidden>→</span>
              </div>
              <h3 className="font-display text-display-md accent-gradient mb-5 leading-tight">
                {comparison.product.title}
              </h3>
              <ul className="space-y-2 text-fog-100">
                {comparison.product.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base">
                    <span className="h-1 w-3 rounded-full bg-electric-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </motion.div>
      </motion.div>

      {/* Manifesto final — con 3D como backdrop */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="relative rounded-2xl surface overflow-hidden"
      >
        {/* Escena 3D de convergencia como fondo */}
        {show3D && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{ zIndex: 0 }}
          >
            <ClosingScene3D />
          </div>
        )}

        {/* Capa de oscurecimiento para legibilidad */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/40 to-ink-950/70"
          style={{ zIndex: 1 }}
        />

        {/* Resplandor original cuando no hay 3D */}
        {!show3D && (
          <div aria-hidden className="absolute inset-0 bg-radial-glow opacity-80" style={{ zIndex: 1 }} />
        )}

        {/* Contenido */}
        <div className="relative p-8 lg:p-14" style={{ zIndex: 2 }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-electric-400 mb-6">
            Mensaje final
          </p>
          <p className="font-display text-[clamp(2.7rem,9vw,6.25rem)] text-gradient max-w-5xl leading-[0.98] tracking-[-0.03em]">
            {cierre.manifesto[0]}
            <br />
            <span className="accent-gradient">{cierre.manifesto[1]}</span>
          </p>

          <p className="mt-8 text-lg text-fog-200 max-w-4xl leading-relaxed">
            {cierre.ending}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onJump(0)}
              className="inline-flex items-center gap-2 rounded-full hairline bg-ink-800/40 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-fog-200 hover:text-fog-50 transition"
            >
              Volver al inicio
              <span aria-hidden>↑</span>
            </button>
            <button
              onClick={() => onJump(0)}
              className="inline-flex items-center gap-2 rounded-full hairline bg-ink-800/30 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-fog-300 hover:text-fog-100 transition"
            >
              Revisar apertura
              <span aria-hidden>↺</span>
            </button>
          </div>

          <div className="mt-12 pt-6 border-t border-fog-500/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-fog-500">
            <span>{cierre.thanks}</span>
            <span>Alexis Valdez Cortez · Product Designer · 2026</span>
          </div>
        </div>
      </motion.div>
    </Section>
  );
});
