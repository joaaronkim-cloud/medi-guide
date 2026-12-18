import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}", "./data/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      // Every color comes from the tokens in app/globals.css.
      colors: {
        paper: "var(--paper)",
        sand: "var(--paper-deep)",
        line: "var(--rule)",
        ink: "var(--ink)",
        muted: "var(--ink-muted)",
        teal: { DEFAULT: "var(--action)", dark: "var(--action-hover)", soft: "var(--action-soft)" },
        // For dates and deadlines only.
        poppy: { DEFAULT: "var(--alert-edge)", soft: "var(--alert-bg)" },
        focus: "var(--focus)",
      },
    },
  },
  plugins: [],
};

export default config;
