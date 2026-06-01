"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";
import type { PaxCard } from "@/data/presentationContent";

interface Props {
  card: PaxCard;
  index: number;
  onClick: () => void;
}

const colorMap = {
  electric: {
    border: "border-electric-400/30",
    glow: "hover:shadow-[0_0_0_1px_rgba(91,185,255,0.25),0_16px_48px_-12px_rgba(46,156,255,0.4)]",
    eyebrow: "text-electric-400",
    tag: "bg-electric-400/10 text-electric-400 border-electric-400/20",
    corner: "border-electric-400/20",
    cta: "group-hover:text-electric-400",
  },
  amber: {
    border: "border-signal-amber/30",
    glow: "hover:shadow-[0_0_0_1px_rgba(242,181,68,0.25),0_16px_48px_-12px_rgba(242,181,68,0.4)]",
    eyebrow: "text-signal-amber",
    tag: "bg-signal-amber/10 text-signal-amber border-signal-amber/20",
    corner: "border-signal-amber/20",
    cta: "group-hover:text-signal-amber",
  },
  violet: {
    border: "border-[#8C7BFF]/30",
    glow: "hover:shadow-[0_0_0_1px_rgba(140,123,255,0.25),0_16px_48px_-12px_rgba(140,123,255,0.4)]",
    eyebrow: "text-[#8C7BFF]",
    tag: "bg-[#8C7BFF]/10 text-[#8C7BFF] border-[#8C7BFF]/20",
    corner: "border-[#8C7BFF]/20",
    cta: "group-hover:text-[#8C7BFF]",
  },
  green: {
    border: "border-signal-green/30",
    glow: "hover:shadow-[0_0_0_1px_rgba(108,227,176,0.25),0_16px_48px_-12px_rgba(108,227,176,0.4)]",
    eyebrow: "text-signal-green",
    tag: "bg-signal-green/10 text-signal-green border-signal-green/20",
    corner: "border-signal-green/20",
    cta: "group-hover:text-signal-green",
  },
};

export function EvidenceCard({ card, index, onClick }: Props) {
  const c = colorMap[card.color];

  return (
    <motion.button
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      onClick={onClick}
      className={cn(
        "group relative text-left w-full rounded-xl p-5 lg:p-6 transition-all duration-300",
        "surface border",
        c.border,
        c.glow,
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-1 focus-visible:ring-offset-ink-900"
      )}
      aria-haspopup="dialog"
    >
      {/* Corner accent */}
      <span
        aria-hidden
        className={cn(
          "absolute top-0 right-0 w-9 h-9 border-l border-b rounded-bl-xl pointer-events-none",
          c.corner
        )}
      />

      {/* Eyebrow */}
      <p className={cn("font-mono text-[9px] uppercase tracking-[0.24em] mb-3", c.eyebrow)}>
        {card.eyebrow}
      </p>

      {/* Title */}
      <h3 className="font-display text-display-sm text-fog-50 leading-tight mb-2">
        {card.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-fog-300 leading-snug mb-4 line-clamp-2">
        {card.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-full",
              "text-[9px] font-mono uppercase tracking-[0.14em] border",
              c.tag
            )}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div
        className={cn(
          "mt-4 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-fog-500 transition-colors",
          c.cta
        )}
      >
        <span>Ver contexto</span>
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </div>
    </motion.button>
  );
}
