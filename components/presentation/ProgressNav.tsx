"use client";

import { motion } from "framer-motion";
import { sections } from "@/data/presentationContent";
import { cn } from "@/lib/utils";

interface ProgressNavProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  progress: number;
}

export function ProgressNav({ activeIndex, onSelect, progress }: ProgressNavProps) {
  return (
    <nav
      aria-label="Navegación de la presentación"
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
    >
      <div className="pointer-events-auto bg-gradient-to-b from-ink-950/80 via-ink-950/55 to-transparent backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-6">
          <button
            onClick={() => onSelect(0)}
            className="group flex items-center gap-2.5 text-left flex-shrink-0"
            aria-label="Volver al inicio"
          >
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-ink-800 hairline">
              <span className="absolute inset-1 rounded-sm bg-gradient-to-br from-electric-400/40 to-violet-accent/40" />
              <span className="relative font-mono text-[9px] tracking-widest text-fog-50">
                AVC
              </span>
            </span>
            <span className="hidden sm:inline-flex flex-col leading-tight whitespace-nowrap">
              <span className="text-[10px] uppercase tracking-[0.2em] text-fog-400">
                Alexis Valdez Cortez
              </span>
              <span className="text-xs text-fog-100">Product Designer</span>
            </span>
          </button>

          <div className="hidden xl:flex items-center gap-0.5 flex-1 justify-center min-w-0">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelect(s.index)}
                aria-label={`Ir a ${s.longName}`}
                aria-current={s.index === activeIndex ? "step" : undefined}
                className={cn(
                  "relative px-2.5 py-2 text-[10px] uppercase tracking-[0.16em] transition whitespace-nowrap",
                  s.index === activeIndex
                    ? "text-fog-50"
                    : "text-fog-400 hover:text-fog-100"
                )}
              >
                <span className="relative">
                  {s.shortName}
                  {s.index === activeIndex && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute -inset-x-2 -inset-y-1 -z-10 rounded-md bg-ink-700 hairline"
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          {/* compact section indicator visible on smaller screens */}
          <div className="xl:hidden flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-fog-300 min-w-0 truncate">
            <span className="font-mono text-fog-400">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-fog-50 truncate">
              {sections[activeIndex]?.shortName}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-fog-400 flex-shrink-0">
            <span className="font-mono">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-5 bg-fog-500/40" />
            <span className="font-mono">{String(sections.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* progress bar */}
        <div className="h-px w-full bg-fog-500/10">
          <motion.div
            className="h-full bg-gradient-to-r from-electric-500 to-violet-accent"
            style={{ width: `${Math.max(2, progress * 100)}%` }}
            transition={{ ease: "easeOut", duration: 0.4 }}
          />
        </div>
      </div>

      {/* side dots (desktop) */}
      <div className="pointer-events-auto hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 flex-col gap-3">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.index)}
            aria-label={`Ir a sección ${s.index + 1}: ${s.longName}`}
            className="group relative flex items-center gap-3"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300",
                s.index === activeIndex
                  ? "w-7 bg-electric-400"
                  : "w-3 bg-fog-500/40 group-hover:bg-fog-300"
              )}
            />
            <span
              className={cn(
                "absolute right-10 whitespace-nowrap text-[10px] uppercase tracking-[0.18em] transition opacity-0 -translate-x-1 text-fog-100",
                "group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {s.shortName}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
