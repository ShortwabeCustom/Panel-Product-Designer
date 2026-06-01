"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { noventaDias, roadmapPhases } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

export const Roadmap90Days = forwardRef<HTMLElement, Props>(function Roadmap90Days(
  { index, total },
  ref
) {
  return (
    <Section
      ref={ref}
      id="noventa-dias"
      index={index}
      total={total}
      eyebrow={noventaDias.eyebrow}
      title={noventaDias.headline}
      subtitle={noventaDias.subheadline}
    >
      <motion.div
        variants={stagger(0.1, 0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="relative"
      >
        {/* timeline line */}
        <motion.div
          aria-hidden
          variants={fadeUp}
          className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-electric-500/20 via-electric-500/60 to-violet-accent/40 hidden md:block"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {roadmapPhases.map((phase, i) => (
            <motion.article
              key={phase.id}
              variants={fadeUp}
              custom={i}
              className="relative rounded-2xl surface p-7 lg:p-8"
            >
              <div className="hidden md:flex absolute -top-2 left-8 h-4 w-4 items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-electric-400 shadow-[0_0_12px_rgba(91,185,255,0.7)]" />
              </div>

              <div className="flex items-baseline justify-between mb-5">
                <p className="font-display text-display-lg text-gradient leading-none">
                  {phase.range}
                </p>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-fog-400">
                  días
                </p>
              </div>

              <h3 className="font-display text-display-sm text-fog-50 mb-1 leading-tight">
                {phase.title}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-electric-400 mb-5">
                Fase {String(i + 1).padStart(2, "0")}
              </p>

              <ul className="space-y-2">
                {phase.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-fog-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-electric-400/80 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.p
          variants={fadeUp}
          className="mt-10 font-display text-display-sm text-gradient max-w-3xl"
        >
          Diseño visible, medible y conectado con el negocio.
        </motion.p>
      </motion.div>
    </Section>
  );
});
