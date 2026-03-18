import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: "var(--color-brown)",
          "brown-light": "var(--color-brown-light)",
          dark: "var(--color-dark)",
          cream: "var(--color-cream)",
          "cream-dark": "var(--color-cream-dark)",
          green: "var(--color-green)",
          "green-dark": "var(--color-green-dark)",
          rule: "var(--color-rule)",
          "map-tan": "var(--color-map-tan)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.08)",
        elevated: "0 8px 40px rgba(0,0,0,0.12)",
      },
      maxWidth: {
        container: "var(--container)",
      },
    },
  },
  plugins: [],
};

export default config;
