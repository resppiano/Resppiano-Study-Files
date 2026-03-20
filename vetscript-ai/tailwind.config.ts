import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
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
    },
  },
  plugins: [],
};
export default config;
