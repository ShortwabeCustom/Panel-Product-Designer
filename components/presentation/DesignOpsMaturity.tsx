"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  designOps,
  maturityLevels,
  transformationFlow,
} from "@/data/presentationContent";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

export const DesignOpsMaturity = forwardRef<HTMLElement, Props>(
  function DesignOpsMaturity({ index, total }, ref) {
    const [active, setActive] = useState<string>(maturityLevels[2].id);
    const current =
      maturityLevels.find((m) => m.id === active) ?? maturityLevels[0];

    return (
      <Section
        ref={ref}
        id="design-ops"
        index={index}
        total={total}
        eyebrow={designOps.eyebrow}
        title={designOps.headline}
        subtitle={designOps.subheadline}
      >
        {/* transformation flow at top */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mb-12 surface rounded-xl p-6 lg:p-7"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric-400">
              Ruta
            </span>
            <span className="h-px flex-1 bg-fog-500/15" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-fog-400">
              Investigación → Evolución
            </span>
          </div>

          <motion.div
            variants={stagger(0.2, 0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2"
          >
            {transformationFlow.map((node, i) => (
              <div
                key={node.id}
                className="flex items-center gap-2 sm:gap-3 flex-shrink-0"
              >
                <motion.div
                  variants={fadeUp}
                  className="flex flex-col items-center gap-2 min-w-[90px]"
                >
                  <div className="relative h-9 w-9 rounded-full bg-ink-800 hairline flex items-center justify-center">
                    <span className="absolute inset-1 rounded-full bg-gradient-to-br from-electric-500/30 to-violet-accent/20" />
                    <span className="relative font-mono text-[10px] text-fog-100">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-fog-200 whitespace-nowrap">
                    {node.label}
                  </span>
                </motion.div>
                {i < transformationFlow.length - 1 && (
                  <motion.svg
                    variants={fadeUp}
                    width="24"
                    height="12"
                    viewBox="0 0 24 12"
                    className="flex-shrink-0 -mt-5"
                  >
                    <path
                      d="M0 6 L20 6"
                      stroke="rgba(91,185,255,0.5)"
                      strokeWidth="1"
                    />
                    <path
                      d="M16 2 L20 6 L16 10"
                      stroke="rgba(91,185,255,0.7)"
                      strokeWidth="1"
                      fill="none"
                    />
                  </motion.svg>
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* maturity ladder */}
        <motion.div
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 items-stretch"
        >
          <motion.div
            variants={fadeUp}
            className="relative rounded-2xl surface p-7 lg:p-8 overflow-hidden min-w-0"
          >
            <div aria-hidden className="absolute inset-0 bg-grid opacity-15" />
            <div className="relative space-y-3">
              {maturityLevels.map((level, i) => {
                const isActive = level.id === active;
                const widthPct = 64 + i * 12;
                return (
                  <button
                    key={level.id}
                    onMouseEnter={() => setActive(level.id)}
                    onFocus={() => setActive(level.id)}
                    onClick={() => setActive(level.id)}
                    className={cn(
                      "group relative w-full text-left transition",
                      isActive ? "scale-[1.005]" : "opacity-80 hover:opacity-100"
                    )}
                    style={{ width: `${widthPct}%` }}
                  >
                    <div
                      className={cn(
                        "rounded-xl p-5 transition-all duration-300 border",
                        isActive
                          ? "border-electric-400/50 bg-gradient-to-r from-ink-700 to-ink-800"
                          : "border-fog-500/15 bg-ink-800/50"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-fog-400 w-8">
                          {level.level}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-display-sm text-fog-50 leading-tight">
                            {level.title}
                          </p>
                          <p className="line-clamp-2 text-base text-fog-300 mt-1 leading-snug">
                            {level.body}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full transition flex-shrink-0",
                            isActive
                              ? "bg-electric-400 shadow-[0_0_12px_rgba(91,185,255,0.7)]"
                              : "bg-fog-500/30"
                          )}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-6 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-fog-500">
              <span>Reactivo</span>
              <span className="h-px flex-1 mx-4 bg-fog-500/20" />
              <span>Sistémico</span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col min-w-0 pt-1">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-electric-400 mb-3">
              Nivel · {current.level}
            </p>
            <motion.h3
              key={current.id + "-h"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-display text-display-md text-fog-50 mb-3"
            >
              {current.title}
            </motion.h3>
            <motion.p
              key={current.id + "-b"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="line-clamp-2 text-base text-fog-200 leading-snug mb-6"
            >
              {current.body}
            </motion.p>
            <ul className="space-y-3">
              {current.examples.map((ex, i) => (
                <motion.li
                  key={ex}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                  className="flex items-start gap-3 text-base text-fog-200 leading-snug"
                >
                  <span className="mt-2 h-1 w-3 bg-electric-400/80 rounded-full flex-shrink-0" />
                  {ex}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </Section>
    );
  }
);
