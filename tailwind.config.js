/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        emerald: { DEFAULT: "#10b981" },
        cyan: { DEFAULT: "#22d3ee" },
        violet: { DEFAULT: "#8b5cf6" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blink: { "50%": { opacity: "0" } },
        pulseNode: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(16,185,129,0.0)" },
          "50%": { boxShadow: "0 0 24px 4px rgba(16,185,129,0.55)" },
        },
      },
      animation: {
        spinSlow: "spinSlow 8s linear infinite",
        float: "float 5s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        pulseNode: "pulseNode 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
