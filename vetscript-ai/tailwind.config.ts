import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "va-blue": "#003f72",
        "va-blue-light": "#0071bc",
        "va-red": "#c4262e",
        "va-gold": "#f0ab00",
        "va-green": "#2e8540",
      },
      fontFamily: {
        sans: ["Source Sans Pro", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      keyframes: {
        "count-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "star-twinkle": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "count-up": "count-up 0.6s ease-out forwards",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "star-twinkle": "star-twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
