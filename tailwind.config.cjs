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
        primary: "#050816",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        'hero-pattern': `
          linear-gradient(rgba(111,185,112,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(111,185,112,0.06) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'hero-pattern': '28px 28px',
      },
    },
  },
  plugins: [],
};
