import type { Config } from "tailwindcss";

/**
 * SOLVENYSE DESIGN TOKENS
 * -----------------------
 * Centralized brand theme. Re-theme the whole site by editing values here —
 * every component references these tokens instead of raw Tailwind colors.
 *
 * Palette logic:
 *  - primary-*  → deep purple, dominant CTA / accent (brand core)
 *  - silver-*   → cool gray, secondary text / borders / dividers
 *  - ink-*      → near-black backgrounds (dark sections, footer, page base)
 *  - signal     → bright violet "glow" used ONLY for the signature
 *                 node/connection motif (hero graph, hover traces) —
 *                 never for body text, to keep it special.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "3rem",
        xl: "4rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6D28D9",
          50: "#F4EEFD",
          100: "#E7D9FB",
          200: "#CBAEF6",
          300: "#AE83F1",
          400: "#9159E8",
          500: "#7C3CDE",
          600: "#6D28D9",
          700: "#5B1FB3",
          800: "#4B0082",
          900: "#33005A",
          950: "#1E0B3D",
        },
        silver: {
          DEFAULT: "#C7C9D9",
          50: "#F8F8FA",
          100: "#F1F1F5",
          200: "#E5E7EB",
          300: "#D3D5E0",
          400: "#C7C9D9",
          500: "#A9ACC0",
          600: "#8A8DA3",
          700: "#6B6E82",
          800: "#4C4E5C",
          900: "#2E2F38",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          50: "#F4F4F5",
          100: "#1A1A1F",
          200: "#17171B",
          300: "#131316",
          400: "#111111",
          500: "#0D0D0F",
          600: "#0A0A0A",
          950: "#050506",
        },
        signal: {
          DEFAULT: "#A78BFA",
          soft: "#8B5CF6",
          bright: "#C4B5FD",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "grid-trace":
          "linear-gradient(hsl(0 0% 100% / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.04) 1px, transparent 1px)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(167, 139, 250, 0.45)",
        "glow-sm": "0 0 20px -6px rgba(167, 139, 250, 0.4)",
        card: "0 8px 30px -12px rgba(0,0,0,0.5)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-node": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 32s linear infinite",
        "pulse-node": "pulse-node 3.2s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
