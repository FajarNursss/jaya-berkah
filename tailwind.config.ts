import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F8FAFC",
          warm: "#FAF8F5",
          border: "#E2E8F0",
          dark: "#0F172A",
        },
        ink: {
          primary: "#0F172A",
          secondary: "#475569",
          muted: "#64748B",
        },
        brand: {
          // Digunakan HANYA untuk aksen logo dan ikon
          accent: "#0072CE",
        },
        gas: {
          bright: {
            DEFAULT: "#DF1683",
            light: "#FDF2F8",
            border: "#FBCFE8",
          },
          melon: {
            DEFAULT: "#78BE20",
            dark: "#3F7D10",
            light: "#F4FCEB",
            border: "#D9F99D",
          },
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0", opacity: "0" },
          to: {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
          to: { height: "0", opacity: "0" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
