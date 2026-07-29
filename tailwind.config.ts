import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#07090F", panel: "#111827", card: "#161B22", cyan: "#00E5FF", violet: "#7C3AED" }, fontFamily: { display: ["var(--font-space)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] }, boxShadow: { glow: "0 0 50px rgba(0,229,255,.16)" } } }, plugins: [] };
export default config;
