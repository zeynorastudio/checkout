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
        cream: "#F5EFE6",
        ink: "#111111",
        maroon: "#6C1731",
        "gold-tan": "#BB956B",
        "topbar-border": "#DDD1D4",
        gold: {
          light: "#D4AF37",
          DEFAULT: "#B8860B",
          dark: "#8B6914",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #D4AF37 0%, #B8860B 50%, #8B6914 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212, 175, 55, 0.35)",
        "gold-lg": "0 0 32px rgba(212, 175, 55, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
