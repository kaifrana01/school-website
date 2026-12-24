import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F294A",
        amber: "#F59E0B",
        canvas: "#F8FAFC",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 41, 74, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
