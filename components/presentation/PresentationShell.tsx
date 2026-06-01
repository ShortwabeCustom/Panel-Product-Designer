"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sections } from "@/data/presentationContent";
import { ProgressNav } from "./ProgressNav";
import { HeroSystem } from "./HeroSystem";
import { RadialCapabilityMap } from "./RadialCapabilityMap";
import { ProductDesignLoop } from "./ProductDesignLoop";
import { EvidenceBoard } from "./EvidenceBoard";
import { InsightMatrix } from "./InsightMatrix";
import { DesignOpsMaturity } from "./DesignOpsMaturity";
import { ImpactDashboard } from "./ImpactDashboard";
import { CapabilityFlywheel } from "./CapabilityFlywheel";
import { Roadmap90Days } from "./Roadmap90Days";
import { FinalManifesto } from "./FinalManifesto";

const ORDER = [
  HeroSystem,
  RadialCapabilityMap,
  ProductDesignLoop,
  EvidenceBoard,
  InsightMatrix,
  DesignOpsMaturity,
  ImpactDashboard,
  CapabilityFlywheel,
  Roadmap90Days,
  FinalManifesto,
];

export function PresentationShell() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    const node = sectionRefs.current[clamped];
    const container = containerRef.current;
    if (!node || !container) return;
    container.scrollTo({ top: node.offsetTop, behavior: "smooth" });
  }, []);

  // observe scroll progress + active section
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const max = container.scrollHeight - container.clientHeight;
      setProgress(max <= 0 ? 0 : scrollTop / max);

      // active by which section's top is closest above the midpoint
      const mid = scrollTop + container.clientHeight * 0.4;
      let current = 0;
      sectionRefs.current.forEach((node, i) => {
        if (node && node.offsetTop <= mid) current = i;
      });
      setActiveIndex((prev) => (prev === current ? prev : current));
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          goTo(activeIndex + 1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          goTo(activeIndex - 1);
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(sections.length - 1);
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeIndex, goTo]);

  const total = sections.length;

  const renderedSections = useMemo(
    () =>
      sections.map((meta, i) => {
        const Comp = ORDER[i];
        return (
          <Comp
            key={meta.id}
            index={i}
            total={total}
            onNext={() => goTo(i + 1)}
            onPrev={() => goTo(i - 1)}
            onJump={goTo}
            ref={(el: HTMLElement | null) => {
              sectionRefs.current[i] = el;
            }}
          />
        );
      }),
    [goTo, total]
  );

  return (
    <>
      <ProgressNav activeIndex={activeIndex} progress={progress} onSelect={goTo} />
      <div
        ref={containerRef}
        className="scroll-snap-container h-[100dvh] w-full overflow-y-scroll overflow-x-hidden"
      >
        {renderedSections}
      </div>
    </>
  );
}
