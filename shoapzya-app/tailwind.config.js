/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: NativeWind v4 preset must be first
  presets: [require("nativewind/preset")],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#E8305E",
          soft: "#FFEBEE",
          dark: "#B71C1C",
        },
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#FCF5E5",
        },
        background: {
          light: "#F8F6F6",
          dark: "#12080A",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#1E1214",
        },
      },
      fontFamily: {
        outfit: ["Outfit_400Regular"],
        "outfit-bold": ["Outfit_700Bold"],
        "outfit-medium": ["Outfit_500Medium"],
        inter: ["Inter_400Regular"],
        "inter-bold": ["Inter_700Bold"],
        "inter-medium": ["Inter_500Medium"],
      },
    },
  },
  plugins: [],
};
