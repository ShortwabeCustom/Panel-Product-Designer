import type { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 * i,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: {
      delay: 0.05 * i,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const stagger = (delayChildren = 0.1, staggerChildren = 0.08): Variants => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { delayChildren, staggerChildren },
  },
});

export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      delay: 0.15 + i * 0.1,
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const VIEWPORT = { once: true, amount: 0.4 } as const;
