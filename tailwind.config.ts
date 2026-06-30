import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        meesho: {
          pink: "#F43397",
          pinkHover: "#E91E76",
          pinkLight: "#FCE7F3",
          dark: "#1A1A1A",
        },
        kavach: {
          plum: "#501049",
          saffron: "#F97316",
          success: "#10B981",
          warning: "#F97316",
          error: "#EF4444",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
