/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: { 
    extend: {
      colors: {
        'dark-purple': "#0A0C1B",
        "tinted-white": "#BDC4D2",
        "grey-blue": "#454C65",
      }, 
      fontFamily: {
        "nunito": ["Nunito_400Regular"],
        "nunito-bold": ["Nunito_700Bold"],
        "sans": ["Nunito_400Regular"],
      },
    } 
  },
  plugins: [],
};
