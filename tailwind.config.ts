import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2f2926",
        mist: "#f7f2ec",
        rosepaper: "#eee0d9",
        wine: "#7c3f47",
        moss: "#60715d",
        candle: "#f6d8a8",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(47, 41, 38, 0.12)",
      },
    },
  },
  plugins: [forms],
};

export default config;
