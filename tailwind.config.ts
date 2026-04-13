import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#16324f",
          ocean: "#245b73",
          mist: "#e9f1f4",
          sand: "#f4f0e8",
          copper: "#bf7c50",
          slate: "#5f7181"
        }
      },
      boxShadow: {
        panel: "0 20px 60px rgba(18, 38, 63, 0.12)",
        soft: "0 10px 30px rgba(18, 38, 63, 0.08)"
      },
      backgroundImage: {
        "hero-grid": "linear-gradient(rgba(22,50,79,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(22,50,79,0.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
