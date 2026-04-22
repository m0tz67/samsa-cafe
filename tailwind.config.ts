import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#F6EBDD",
        parchment: "#EFE1D1",
        clay: "#7A5230",
        cedar: "#A06B45",
        ink: "#2E2A26",
        mist: "#C8AE95"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(122, 82, 48, 0.12)"
      },
      fontFamily: {
        serif: ["var(--font-heading)", "Georgia", "serif"],
        sans: ["var(--font-body)", "Arial", "sans-serif"]
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at top left, rgba(255,255,255,0.55), transparent 36%), radial-gradient(circle at bottom right, rgba(160,107,69,0.12), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
