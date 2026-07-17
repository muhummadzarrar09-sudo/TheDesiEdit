import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-dark": "var(--surface-dark)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        marigold: "var(--marigold)",
        rani: "var(--rani)",
        mehndi: "var(--mehndi)",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Lora", "serif"],
        ui: ["Inter", "sans-serif"],
        urdu: ["Noto Nastaliq Urdu", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
