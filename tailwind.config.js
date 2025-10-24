/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#0D0D0D",
          dark: "#000000",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#FFD700",
        },
        gray: {
          text: "#E5E5E5",
        },
      },
    },
  },
  plugins: [],
};
