import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070A12",
          900: "#0A0F1C",
          800: "#101624",
          700: "#151C2E",
          600: "#1C2438",
          500: "#2A3349",
        },
        fog: {
          50: "#F5F7FA",
          100: "#E6EAF2",
          200: "#C7CEDD",
          300: "#AAB4C4",
          400: "#7C8699",
          500: "#5A6478",
        },
        electric: {
          400: "#5BB9FF",
          500: "#2E9CFF",
          600: "#1B7FE0",
        },
        violet: {
          accent: "#8C7BFF",
        },
        signal: {
          green: "#6CE3B0",
          amber: "#F2B544",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 8vw, 4.625rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.75rem, 5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(2rem, 3vw, 2.625rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(1.5rem, 2vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "body-lg": ["clamp(1rem, 1.2vw, 1.125rem)", { lineHeight: "1.6" }],
        "body-sm": ["clamp(0.875rem, 1vw, 1rem)", { lineHeight: "1.55" }],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(170,180,196,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(170,180,196,0.04) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 35%, rgba(46,156,255,0.18) 0%, rgba(7,10,18,0) 65%)",
      },
      boxShadow: {
        "card": "0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.6)",
        "glow-blue": "0 0 0 1px rgba(91,185,255,0.25), 0 12px 40px -10px rgba(46,156,255,0.35)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        "drift": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-6px,0)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 6s ease-in-out infinite",
        "drift": "drift 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
