"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { impacto, impactDimensions } from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

export const ImpactDashboard = forwardRef<HTMLElement, Props>(
  function ImpactDashboard({ index, total }, ref) {
    return (
      <Section
        ref={ref}
        id="impacto"
        index={index}
        total={total}
        eyebrow={impacto.eyebrow}
        title={impacto.headline}
        subtitle={impacto.subheadline}
      >
        <motion.div
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {impactDimensions.map((dim, i) => (
            <motion.article
              key={dim.id}
              variants={fadeUp}
              custom={i}
              className="group relative rounded-2xl surface p-6 overflow-hidden flex flex-col"
            >
              <div
                aria-hidden
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-electric-500/10 blur-2xl opacity-60 group-hover:opacity-100 transition"
              />

              <div className="relative flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric-400">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <span className="font-mono text-[10px] text-fog-500">
                    DIM
                  </span>
                </div>

                <h3 className="font-display text-display-sm text-fog-50 leading-tight mb-2">
                  {dim.title}
                </h3>

                <p className="text-xs uppercase tracking-[0.18em] text-electric-400 mb-5">
                  {dim.metric}
                </p>

                <ul className="space-y-2 mt-auto">
                  {dim.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-fog-200"
                    >
                      <span className="h-1 w-3 rounded-full bg-electric-400/70 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* synthetic indicators bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {[
            { k: "Continuidad", v: "+", label: "del caso" },
            { k: "Retrabajo", v: "−", label: "operativo" },
            { k: "Evidencia", v: "+", label: "para decidir" },
            { k: "Lenguaje", v: "=", label: "común" },
          ].map((row) => (
            <div
              key={row.k}
              className="hairline rounded-lg bg-ink-800/40 px-4 py-3 flex items-center gap-3"
            >
              <span className="font-display text-2xl text-electric-400 leading-none">
                {row.v}
              </span>
              <div className="leading-tight">
                <p className="text-xs uppercase tracking-[0.18em] text-fog-100">
                  {row.k}
                </p>
                <p className="text-[11px] text-fog-400">{row.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </Section>
    );
  }
);
