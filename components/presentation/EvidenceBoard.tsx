"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { ModalOverlay } from "./ModalOverlay";
import { PaxGicEvidenceScene } from "./PaxGicEvidenceScene";
import { paxGic, paxGicScene } from "@/data/presentationContent";
import { fadeUp, VIEWPORT } from "@/lib/motion";
import { useThreePerformance } from "@/lib/use-three-performance";

interface Props {
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
}

export const EvidenceBoard = forwardRef<HTMLElement, Props>(function EvidenceBoard(
  { index, total },
  ref
) {
  const [openId, setOpenId] = useState<string | null>(null);
  const perfTier = useThreePerformance();

  const openCard = paxGicScene.cards.find((c) => c.id === openId) ?? null;

  return (
    <Section
      ref={ref}
      id="pax-gic"
      index={index}
      total={total}
      eyebrow={paxGic.eyebrow}
      title={paxGic.headline}
      subtitle={paxGic.subheadline}
    >
      {/* Editorial scene */}
      <PaxGicEvidenceScene
        onCardClick={setOpenId}
        perfTier={perfTier}
      />

      {/* Meta strip */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        {[
          { label: "Actores",      items: paxGic.meta.actors },
          { label: "Herramientas", items: paxGic.meta.tools },
          { label: "Métodos",      items: paxGic.meta.methods },
        ].map((row) => (
          <div
            key={row.label}
            className="hairline rounded-lg bg-ink-800/40 px-4 py-4"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fog-400 mb-3">
              {row.label}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {row.items.map((item) => (
                <span
                  key={item}
                  className="text-[9px] uppercase tracking-[0.16em] text-fog-200 px-2 py-1 rounded-full hairline bg-ink-700/40"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Detail modal */}
      <ModalOverlay
        open={!!openCard}
        onClose={() => setOpenId(null)}
        eyebrow={openCard?.eyebrow}
        title={openCard?.title}
      >
        <p className="mb-3 text-fog-200 leading-relaxed">{openCard?.description}</p>
        <p className="text-fog-400 leading-relaxed">{openCard?.detailBody}</p>

        {openCard && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {openCard.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-[0.16em] text-fog-300 hairline bg-ink-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </ModalOverlay>
    </Section>
  );
});
