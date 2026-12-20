import type { Config } from "tailwindcss";

/**
 * BUTIK® design tokens.
 * The palette is intentionally tiny: ink, paper, signal, mist. Nothing else.
 * Loaded from app/globals.css via `@config`. Tailwind also exposes every token
 * as a CSS variable (e.g. var(--color-signal)).
 */
const config = {
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        paper: "#ffffff",
        signal: "#ef290f",
        mist: "#d8d8d8",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale. Tight leading, negative tracking on the big sizes.
        "display-xl": [
          "clamp(3.25rem, 10.5vw, 11.5rem)",
          { lineHeight: "0.9", letterSpacing: "-0.045em" },
        ],
        "display-lg": [
          "clamp(2.75rem, 7.5vw, 8rem)",
          { lineHeight: "0.92", letterSpacing: "-0.04em" },
        ],
        "display-md": [
          "clamp(2.125rem, 5vw, 5.25rem)",
          { lineHeight: "0.98", letterSpacing: "-0.035em" },
        ],
        "display-sm": [
          "clamp(1.625rem, 3.2vw, 3.25rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em" },
        ],
        lead: ["clamp(1.125rem, 1.6vw, 1.5rem)", { lineHeight: "1.45", letterSpacing: "-0.01em" }],
        label: ["0.75rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
    },
  },
} satisfies Config;

export default config;
