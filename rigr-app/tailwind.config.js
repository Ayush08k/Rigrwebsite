/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0c0d0f",
        foreground: "#f3f4f6",
        surface: {
          50: "#1e2229",
          100: "#181b20",
          200: "#13161a",
          300: "#0f1114",
          400: "#0c0d0f",
        },
        brand: {
          gold: "#c5a880",
          "gold-light": "#e4ceb0",
          "gold-dark": "#9b8260",
          charcoal: "#14171a",
          border: "rgba(255, 255, 255, 0.08)",
          card: "rgba(22, 26, 31, 0.72)",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-syne)", "sans-serif"],
      },
      letterSpacing: {
        superwide: "0.28em",
      },
      backdropBlur: {
        xs: "2px",
      }
    },
  },
  plugins: [],
};
