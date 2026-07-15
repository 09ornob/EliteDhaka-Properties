/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "#f2ca50",
        "primary-dark": "#3c2f00",
        "surface-dark": "#0d141d",
        "surface-dark-mid": "#19202a",
        "surface-dark-high": "#242a34",
      },
      maxWidth: {
        "container-max": "1440px",
      },
    },
  },
  plugins: [],
};
