


/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        xl: "1280px",
        "2xl": "1400px",
      },
    },

    extend: {
      fontFamily: {
        heading: ["Clash", "sans-serif"],
        body: ["Satoshi", "sans-serif"],
      },

      letterSpacing: {
        tightest: "-0.04em",   // Agenzi style
        tighter: "-0.02em",
      },

      lineHeight: {
        hero: "0.95",
        title: "1.05",
        body: "1.6",
      },
    },
  },
};