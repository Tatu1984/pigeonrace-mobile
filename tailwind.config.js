/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // PigeonRace brand (matches the web app's --brand-primary #2457f5)
      colors: {
        primary: {
          DEFAULT: "#2457F5",
          50: "#EEF3FF",
          100: "#DBE5FF",
          200: "#BFD0FF",
          300: "#93B1FF",
          400: "#5F88FF",
          500: "#3B6BFF",
          600: "#2457F5",
          700: "#1C45D6",
          800: "#1D3AAB",
          900: "#1E3687",
        },
        ink: "#0B1220",
      },
    },
  },
  plugins: [],
}

