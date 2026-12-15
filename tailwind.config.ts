import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}", "./data/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      colors: {
        paper: "#FAF6EE",
        sand: "#F1EADB",
        line: "#D5CBB8",
        ink: "#1B2829",
        muted: "#4A5758",
        teal: { DEFAULT: "#0B5351", dark: "#073B3A", soft: "#E2EDE8" },
        // For dates and deadlines only.
        poppy: { DEFAULT: "#A8400D", soft: "#FBE9DC" },
      },
    },
  },
  plugins: [],
};

export default config;
