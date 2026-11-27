import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { canvas: "#090B12", panel: "#111521", muted: "#9299AB", accent: "#A78BFA" }, boxShadow: { glow: "0 0 80px rgba(139,92,246,.18)" } } },
  plugins: []
};
export default config;