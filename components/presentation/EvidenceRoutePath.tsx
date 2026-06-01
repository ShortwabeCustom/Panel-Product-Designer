"use client";

import { motion } from "framer-motion";

interface Props {
  route: string[];
}

const nodeColors: Record<string, string> = {
  Sucursal:  "#5BB9FF",
  Campo:     "#5BB9FF",
  Sistemas:  "#8C7BFF",
  Hallazgos: "#F2B544",
  Backlog:   "#6CE3B0",
};

export function EvidenceRoutePath({ route }: Props) {
  return (
    <div
      className="flex items-center justify-center flex-wrap gap-y-2 px-4"
      role="list"
      aria-label="Ruta narrativa"
    >
      {route.map((node, i) => {
        const color = nodeColors[node] ?? "#AAB4C4";
        return (
          <div key={node} className="flex items-center gap-2" role="listitem">
            {/* Node */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.08 * i,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              className="flex items-center gap-2"
            >
              {/* Dot */}
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 10px ${color}80`,
                  flexShrink: 0,
                }}
              />
              {/* Label */}
              <span
                className="font-mono text-[9px] uppercase tracking-[0.2em]"
                style={{ color: "rgba(170,180,196,0.75)" }}
              >
                {node}
              </span>
            </motion.div>

            {/* Connector */}
            {i < route.length - 1 && (
              <motion.span
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i + 0.04, duration: 0.4 }}
                style={{ transformOrigin: "left", originX: 0 }}
                className="inline-flex items-center"
                aria-hidden
              >
                <svg width="20" height="8" viewBox="0 0 20 8" fill="none">
                  <path
                    d="M0 4H16M16 4L12 1M16 4L12 7"
                    stroke={color}
                    strokeOpacity="0.4"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.span>
            )}
          </div>
        );
      })}
    </div>
  );
}
