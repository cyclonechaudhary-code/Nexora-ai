import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: { brand: { navy: "#070b1f", blue: "#3b82f6", violet: "#8b5cf6", muted: "#9aa6c7" } },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"], display: ["var(--font-grotesk)", "var(--font-inter)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
