/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ["Oswald", "Impact", "sans-serif"],
      },
      colors: {
        obsidian: "#0E0E10",
      },
    },
  },
  plugins: [],
};
