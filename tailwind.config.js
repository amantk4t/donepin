/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  darkMode: false,
  daisyui: {
    themes: false,
  },
  plugins: [require("daisyui")],
};
