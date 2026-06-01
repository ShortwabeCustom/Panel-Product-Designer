"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface Props {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

export function PaxDeviceModel({ parallaxX, parallaxY }: Props) {
  const reduced = useReducedMotion();

  const rotateY = useTransform(parallaxX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(parallaxY, [-0.5, 0.5], [5, -5]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative z-10 mx-auto"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          rotateY: reduced ? -4 : rotateY,
          rotateX: reduced ? 3 : rotateX,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {/* ── Device body ── */}
        <div
          className="relative mx-auto"
          style={{
            width: 148,
            height: 272,
            background: "linear-gradient(168deg, #1e2840 0%, #111826 55%, #090d18 100%)",
            borderRadius: 22,
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: [
              "0 0 0 1px rgba(255,255,255,0.03)",
              "0 40px 80px -20px rgba(0,0,0,0.95)",
              "0 8px 24px -8px rgba(0,0,0,0.7)",
              "inset 0 1px 0 rgba(255,255,255,0.06)",
              "inset 0 -1px 0 rgba(0,0,0,0.5)",
            ].join(", "),
          }}
        >
          {/* Top sensor strip */}
          <div className="flex justify-center pt-3.5 pb-1.5">
            <div
              style={{
                width: 40,
                height: 4,
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            />
          </div>

          {/* Screen */}
          <div
            className="mx-3 relative overflow-hidden"
            style={{
              height: 155,
              background: "#040810",
              borderRadius: 10,
              border: "1px solid rgba(91,185,255,0.18)",
              boxShadow: "inset 0 0 24px rgba(91,185,255,0.06), 0 0 12px rgba(91,185,255,0.08)",
            }}
          >
            {/* Screen glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(175deg, rgba(91,185,255,0.07) 0%, transparent 55%)",
              }}
            />

            {/* Status bar */}
            <div className="flex items-center justify-between px-2.5 pt-2">
              <span
                style={{
                  fontSize: 6,
                  fontFamily: "JetBrains Mono, monospace",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(91,185,255,0.75)",
                }}
              >
                PAX·OS
              </span>
              <div className="flex items-center gap-0.5">
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#6CE3B0",
                    boxShadow: "0 0 6px rgba(108,227,176,0.8)",
                    animation: "pulse 2.5s ease-in-out infinite",
                  }}
                />
                <div
                  style={{
                    width: 14,
                    height: 7,
                    borderRadius: 2,
                    border: "1px solid rgba(170,180,196,0.3)",
                    position: "relative",
                    marginLeft: 2,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: "1.5px",
                      background: "rgba(108,227,176,0.7)",
                      borderRadius: 1,
                      width: "65%",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* App content mockup */}
            <div className="px-2.5 mt-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "rgba(91,185,255,0.5)",
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    height: 5,
                    width: "70%",
                    borderRadius: 999,
                    background: "rgba(170,180,196,0.12)",
                  }}
                />
              </div>
              <div
                style={{
                  height: 4,
                  width: "55%",
                  borderRadius: 999,
                  background: "rgba(170,180,196,0.07)",
                }}
              />
              <div
                style={{
                  height: 4,
                  width: "80%",
                  borderRadius: 999,
                  background: "rgba(170,180,196,0.07)",
                }}
              />

              {/* Input field */}
              <div
                style={{
                  marginTop: 8,
                  height: 22,
                  borderRadius: 5,
                  background: "rgba(21,28,46,0.9)",
                  border: "1px solid rgba(91,185,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 6px",
                }}
              >
                <div
                  style={{
                    height: 3,
                    width: "60%",
                    borderRadius: 999,
                    background: "rgba(170,180,196,0.18)",
                  }}
                />
                <div
                  style={{
                    height: 10,
                    width: 1,
                    background: "rgba(91,185,255,0.7)",
                    marginLeft: 2,
                    animation: "pulse 1s ease-in-out infinite",
                  }}
                />
              </div>

              {/* Second field */}
              <div
                style={{
                  height: 18,
                  borderRadius: 5,
                  background: "rgba(21,28,46,0.6)",
                  border: "1px solid rgba(170,180,196,0.08)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 6px",
                }}
              >
                <div
                  style={{
                    height: 3,
                    width: "45%",
                    borderRadius: 999,
                    background: "rgba(170,180,196,0.1)",
                  }}
                />
              </div>

              {/* CTA button */}
              <div
                style={{
                  marginTop: 6,
                  height: 20,
                  borderRadius: 5,
                  background: "rgba(46,156,255,0.14)",
                  border: "1px solid rgba(91,185,255,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    height: 3,
                    width: 28,
                    borderRadius: 999,
                    background: "rgba(91,185,255,0.45)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Keypad */}
          <div className="mx-3 mt-2.5">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 4,
              }}
            >
              {Array.from({ length: 12 }).map((_, i) => {
                const labels = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "✱", "0", "✔"];
                const isAction = i === 9 || i === 11;
                return (
                  <div
                    key={i}
                    style={{
                      height: 17,
                      borderRadius: 5,
                      background: isAction
                        ? i === 11
                          ? "rgba(108,227,176,0.12)"
                          : "rgba(140,123,255,0.08)"
                        : "rgba(30,40,64,0.9)",
                      border: isAction
                        ? i === 11
                          ? "1px solid rgba(108,227,176,0.2)"
                          : "1px solid rgba(140,123,255,0.15)"
                        : "1px solid rgba(255,255,255,0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 6,
                        fontFamily: "JetBrains Mono, monospace",
                        color: isAction
                          ? i === 11
                            ? "rgba(108,227,176,0.7)"
                            : "rgba(140,123,255,0.6)"
                          : "rgba(170,180,196,0.35)",
                      }}
                    >
                      {labels[i]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Port indicator */}
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-0.5 items-end"
          >
            {[3, 4, 3].map((h, i) => (
              <div
                key={i}
                style={{
                  width: 2,
                  height: h,
                  borderRadius: 999,
                  background: "rgba(170,180,196,0.18)",
                }}
              />
            ))}
          </div>

          {/* Side highlight */}
          <div
            className="absolute inset-y-0 right-0 w-px pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, transparent 5%, rgba(255,255,255,0.05) 30%, rgba(255,255,255,0.05) 70%, transparent 95%)",
            }}
          />
          <div
            className="absolute inset-y-0 left-0 w-px pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, transparent 5%, rgba(255,255,255,0.02) 30%, rgba(255,255,255,0.02) 70%, transparent 95%)",
            }}
          />
        </div>

        {/* Ground shadow */}
        <div
          className="mx-auto mt-3"
          style={{
            width: 90,
            height: 12,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(0,0,0,0.7) 0%, transparent 70%)",
            filter: "blur(6px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
