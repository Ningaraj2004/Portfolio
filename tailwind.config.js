/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        paper: "#FFFFFF",
        mist: "#F2F2F2",
        smoke: "#A0A0A0",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        condensed: ['"Archivo Expanded"', '"Space Grotesk"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
