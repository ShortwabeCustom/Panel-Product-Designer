"use client";

import { forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/data/presentationContent";

interface SectionProps {
  id: SectionId;
  index: number;
  total: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  align?: "center" | "start";
  background?: "default" | "deep" | "grid";
}

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  {
    id,
    index,
    total,
    eyebrow,
    title,
    subtitle,
    children,
    className,
    align = "start",
    background = "default",
  },
  ref
) {
  return (
    <section
      ref={ref}
      id={`section-${id}`}
      data-section-index={index}
      aria-labelledby={`heading-${id}`}
      className={cn(
        "relative min-h-[100dvh] w-full snap-start snap-always flex flex-col px-6 sm:px-10 lg:px-16 py-16 lg:py-20",
        background === "grid" && "bg-grid",
        background === "deep" && "bg-ink-950",
        align === "center" ? "justify-center items-center text-center" : "justify-center",
        className
      )}
    >
      {background !== "deep" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60"
        />
      )}

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <header className={cn("mb-10 lg:mb-14", align === "center" && "text-center")}>
          <div
            className={cn(
              "flex items-center gap-3 mb-6 text-fog-300",
              align === "center" && "justify-center"
            )}
          >
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-fog-400">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            {eyebrow && (
              <>
                <span className="h-px w-8 bg-fog-500/40" />
                <span className="text-xs tracking-[0.2em] uppercase text-fog-400">
                  {eyebrow}
                </span>
              </>
            )}
          </div>

          <h2
            id={`heading-${id}`}
            className="font-display text-display-lg text-gradient max-w-4xl leading-[1.08]"
          >
            {title}
          </h2>

          {subtitle && (
            <p className="mt-4 text-body-lg text-fog-300 max-w-xl">{subtitle}</p>
          )}
        </header>

        <div className="relative">{children}</div>
      </div>
    </section>
  );
});
