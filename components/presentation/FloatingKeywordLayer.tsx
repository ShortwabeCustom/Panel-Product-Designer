"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface Keyword {
  word: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  delay: number;
}

interface Props {
  keywords: Keyword[];
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

// Different parallax depth per keyword for visual layering
const DEPTHS = [10, -7, 12, -9];

export function FloatingKeywordLayer({ keywords, parallaxX, parallaxY }: Props) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {keywords.map((kw, i) => (
        <KeywordWord
          key={kw.word}
          keyword={kw}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
          depth={DEPTHS[i % DEPTHS.length]}
        />
      ))}
    </div>
  );
}

function KeywordWord({
  keyword,
  parallaxX,
  parallaxY,
  depth,
}: {
  keyword: Keyword;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  depth: number;
}) {
  const x = useTransform(parallaxX, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(parallaxY, [-0.5, 0.5], [-Math.abs(depth) * 0.5, Math.abs(depth) * 0.5]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: keyword.delay, duration: 1.6, ease: "easeOut" }}
      style={{
        x,
        y,
        position: "absolute",
        top: keyword.top,
        bottom: keyword.bottom,
        left: keyword.left,
        right: keyword.right,
        fontSize: "clamp(3rem, 7vw, 6.5rem)",
        fontWeight: 900,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.038)",
        fontFamily: "Inter, system-ui, sans-serif",
        whiteSpace: "nowrap",
        lineHeight: 1,
      }}
    >
      {keyword.word}
    </motion.span>
  );
}
