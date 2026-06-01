"use client";
import { useState, useEffect } from "react";

export type PerfTier = "high" | "medium" | "none";

export function useThreePerformance(): PerfTier {
  const [tier, setTier] = useState<PerfTier>("high");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTier("none");
      return;
    }

    const isMobile =
      window.innerWidth < 768 ||
      /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    if (isMobile) {
      setTier("medium");
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        setTier("none");
        return;
      }
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      if (ext) {
        const renderer = gl.getParameter(
          ext.UNMASKED_RENDERER_WEBGL
        ) as string;
        if (/Intel HD|Intel UHD 6|llvmpipe|swiftshader|Software/i.test(renderer)) {
          setTier("medium");
          return;
        }
      }
    } catch {
      setTier("none");
      return;
    }

    setTier("high");
  }, []);

  return tier;
}
