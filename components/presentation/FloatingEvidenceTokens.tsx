"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface Token {
  type: "check" | "star" | "dot";
  color: "green" | "amber" | "electric" | "violet";
  dx: number;
  dy: number;
  delay: number;
  size: "sm" | "md";
  floatDuration: number;
}

const TOKENS: Token[] = [
  { type: "check", color: "green",    dx: -95,  dy: -55,  delay: 0.6,  size: "md", floatDuration: 4.2 },
  { type: "star",  color: "amber",    dx:  90,  dy: -75,  delay: 0.85, size: "md", floatDuration: 3.8 },
  { type: "check", color: "green",    dx:  105, dy:  50,  delay: 1.05, size: "sm", floatDuration: 4.8 },
  { type: "star",  color: "amber",    dx: -85,  dy:  65,  delay: 1.2,  size: "sm", floatDuration: 5.2 },
  { type: "dot",   color: "electric", dx:   5,  dy: -105, delay: 1.4,  size: "sm", floatDuration: 3.6 },
  { type: "dot",   color: "violet",   dx: -112, dy:  10,  delay: 1.0,  size: "sm", floatDuration: 4.5 },
  { type: "dot",   color: "electric", dx:  118, dy:  -10, delay: 1.3,  size: "sm", floatDuration: 3.9 },
];

const colorDefs = {
  green:    { bg: "rgba(108,227,176,0.12)", border: "rgba(108,227,176,0.35)", fg: "#6CE3B0" },
  amber:    { bg: "rgba(242,181,68,0.12)",  border: "rgba(242,181,68,0.35)",  fg: "#F2B544" },
  electric: { bg: "rgba(91,185,255,0.12)",  border: "rgba(91,185,255,0.35)",  fg: "#5BB9FF" },
  violet:   { bg: "rgba(140,123,255,0.12)", border: "rgba(140,123,255,0.35)", fg: "#8C7BFF" },
};

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
      <path d="M2.5 6.5L5.5 9.5L10.5 3.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon({ color }: { color: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
      <path
        d="M6.5 1.5L7.9 5.1L11.8 5.4L9 7.8L9.9 11.5L6.5 9.5L3.1 11.5L4 7.8L1.2 5.4L5.1 5.1L6.5 1.5Z"
        fill={color}
        opacity="0.9"
      />
    </svg>
  );
}

interface TokenProps {
  token: Token;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  reduced: boolean;
}

function TokenElement({ token, parallaxX, parallaxY, reduced }: TokenProps) {
  const pxMultiplier = token.dx * 0.06;
  const pyMultiplier = token.dy * 0.05;
  const px = useTransform(parallaxX, [-0.5, 0.5], [-pxMultiplier, pxMultiplier]);
  const py = useTransform(parallaxY, [-0.5, 0.5], [-pyMultiplier, pyMultiplier]);

  const size = token.size === "md" ? 34 : 26;
  const c = colorDefs[token.color];

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        marginTop: token.dy - size / 2,
        marginLeft: token.dx - size / 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: token.delay,
          type: "spring",
          stiffness: 220,
          damping: 18,
        }}
        animate={
          reduced
            ? {}
            : {
                y: [-3, 4, -3],
                transition: {
                  duration: token.floatDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: token.delay * 0.5,
                },
              }
        }
        style={{
          x: reduced ? 0 : px,
          width: size,
          height: size,
          borderRadius: "50%",
          background: c.bg,
          border: `1px solid ${c.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 18px ${c.border}`,
        }}
      >
        {token.type === "check" && <CheckIcon color={c.fg} />}
        {token.type === "star" && <StarIcon color={c.fg} />}
        {token.type === "dot" && (
          <div
            style={{
              width: size * 0.3,
              height: size * 0.3,
              borderRadius: "50%",
              background: c.fg,
              boxShadow: `0 0 8px ${c.fg}`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

interface Props {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

export function FloatingEvidenceTokens({ parallaxX, parallaxY }: Props) {
  const reduced = !!useReducedMotion();

  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    >
      {TOKENS.map((token, i) => (
        <TokenElement
          key={i}
          token={token}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
          reduced={reduced}
        />
      ))}
    </div>
  );
}
