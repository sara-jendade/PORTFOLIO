/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        wine: {
          DEFAULT: "rgb(var(--wine) / <alpha-value>)",
          deep: "rgb(var(--wine) / <alpha-value>)",
          light: "rgb(var(--wine-light) / <alpha-value>)",
        },
        nude: "rgb(var(--nude) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Bodoni Moda"', "Georgia", "serif"],
        script: ['"Pinyon Script"', "cursive"],
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(138, 35, 53, 0.55)",
        soft: "0 24px 80px -32px rgba(0, 0, 0, 0.85)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.6)", opacity: "0.45" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(8deg)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "draw-line": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
        "draw-line": "draw-line 1.4s ease-out both",
      },
    },
  },
  plugins: [],
};
