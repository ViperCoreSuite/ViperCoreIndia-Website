import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#131211",
        charcoal: {
          DEFAULT: "#262424",
          light: "#3a3838",
        },
        cream: {
          DEFAULT: "#EEE5DA",
          dark: "#E6DDD1",
          light: "#F5F0EA",
          50: "#FAF8F5",
        },
        gold: {
          DEFAULT: "#C9A96E",
          light: "#D4BA85",
          dim: "rgba(201, 169, 110, 0.12)",
        },
        muted: {
          DEFAULT: "#6B6B6B",
          light: "#999999",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "16px",
        lg: "12px",
        md: "8px",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
