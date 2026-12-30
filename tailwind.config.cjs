/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        bg: "#0d0f0d",
        surface: "#151815",
        line: "#2b302b",
        text: "#ece8dd",
        muted: "#a09d92",
        accent: "#6fb970",
        danger: "#e58a7b",
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
