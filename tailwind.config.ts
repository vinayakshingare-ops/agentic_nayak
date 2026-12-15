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
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        display: [
          "var(--font-display)",
          "var(--font-sans)",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        navy: {
          DEFAULT: "#0B1914",
          800: "#132A22",
          700: "#243B33",
          600: "#475E55",
        },
        forest: {
          DEFAULT: "#063729",
          light: "#0A4D3A",
        },
        surface: {
          DEFAULT: "#FEFCE8",
          card: "#FFFDF5",
          subtle: "#FAF5D8",
          muted: "#F4ECC8",
          pink: "#FDF2F8",
        },
        accent: {
          DEFAULT: "#059669",
          hover: "#047857",
          soft: "#ECFDF5",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(6, 55, 41, 0.04), 0 8px 24px -8px rgba(6, 55, 41, 0.07)",
        "card-hover":
          "0 8px 20px rgba(6, 55, 41, 0.08), 0 20px 40px -14px rgba(5, 150, 105, 0.18)",
        pill: "0 4px 20px -2px rgba(6, 55, 41, 0.09)",
      },
    },
  },
  plugins: [],
};

export default config;
