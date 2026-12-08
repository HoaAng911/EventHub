/** @type {import('tailwindcss').Config} */
module.exports = {
  // Các đường dẫn file chứa class NativeWind
  content: ["./App.{js,jsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};