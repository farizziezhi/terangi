import type { Config } from "tailwindcss";

/**
 * Terangi — Gleap-inspired design system.
 *
 * Tokens follow design.md: light Cloud Canvas base, Porcelain cards, Ink/Graphite
 * text hierarchy, and a single Amethyst accent for interaction. Sky Blue is used
 * sparingly for decorative highlights. Functional danger/success/warning colors
 * are preserved with softer, more modern hues.
 *
 * Many legacy semantic names are kept (e.g. `bg-bg-primary`, `accent-yellow`)
 * but remapped to the new palette so existing markup still resolves cleanly.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Gleap brand tokens
        "cloud-canvas": "#f5f2f0",
        "porcelain": "#ffffff",
        "graphite": "#333333",
        "ink": "#000000",
        "platinum": "#d6d6d6",
        "silver": "#bcbcbc",
        "deep-plum": "#7b7b7b",
        "amethyst": "#f1ccff",
        "sky-blue": "#91e0ff",

        // Surface aliases (kept for backwards compatibility)
        "bg-primary": "#f5f2f0",
        "bg-secondary": "#ffffff",
        "bg-tertiary": "#efebe9",
        border: "#d6d6d6",
        "text-primary": "#000000",
        "text-secondary": "#333333",
        "text-muted": "#7b7b7b",

        // Accent aliases — most map to Amethyst (the brand interaction color),
        // a couple remain as soft chromatic options for decorative variety.
        "accent-amethyst": "#f1ccff",
        "accent-sky": "#91e0ff",
        "accent-red": "#fca5a5",
        "accent-yellow": "#f1ccff", // legacy → primary action
        "accent-blue": "#91e0ff",
        "accent-cyan": "#91e0ff",
        "accent-pink": "#f1ccff",
        "accent-green": "#bbf7d0",
        "accent-purple": "#f1ccff",

        // Functional colors — kept saturated for accessibility-critical states
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        "panic-btn": "#dc2626",
      },
      fontFamily: {
        // Switzer-substitute (Inter) for all body and UI copy.
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        switzer: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        inter: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        // PP Editorial New-substitute (Playfair Display) for editorial headlines.
        editorial: ["'Playfair Display'", "'PP Editorial New'", "ui-serif", "Georgia", "serif"],
        display: ["'Playfair Display'", "'PP Editorial New'", "ui-serif", "Georgia", "serif"],
        // Legacy alias — was Sora; now resolves to Inter so semibold UI labels
        // and old `font-sora` class names keep working.
        sora: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Type scale from design.md
        caption: ["13px", { lineHeight: "1.4" }],
        body: ["16px", { lineHeight: "1.4", letterSpacing: "-0.01em" }],
        subheading: ["20px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        heading: ["32px", { lineHeight: "1.44", letterSpacing: "-0.025em" }],
        "heading-lg": ["48px", { lineHeight: "1.25" }],
        display: ["62px", { lineHeight: "1.3" }],
      },
      borderRadius: {
        // Named radii from the design spec
        card: "24px",
        badge: "10px",
        button: "10px",
        large: "42px",
      },
      boxShadow: {
        // Subtle Gleap shadows — replace the old brutal stack
        md: "rgba(0, 0, 0, 0.04) 0px 8px 16px 0px",
        subtle: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",

        // Legacy aliases — soften brutal shadows so old class names still render
        // gracefully in any unconverted markup.
        brutal: "rgba(0, 0, 0, 0.04) 0px 8px 16px 0px",
        "brutal-sm": "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
        "brutal-lg": "rgba(0, 0, 0, 0.06) 0px 12px 24px 0px",
        "brutal-xl": "rgba(0, 0, 0, 0.08) 0px 20px 40px 0px",
      },
      spacing: {
        // Spacing scale tokens — a small subset of the named values from design.md
        "section": "30px",
        "card-padding": "40px",
      },
      maxWidth: {
        page: "1200px",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.2s ease-out",
        // Keep these names defined so any leftover usage doesn't error,
        // but make them gentle — Gleap aesthetic is calm.
        "bounce-slow": "floatSoft 6s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        wiggle: "floatSoft 5s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
