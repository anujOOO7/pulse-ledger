import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f3f7f6",
          100: "#e5ecea",
          200: "#cad7d3",
          300: "#9fb4ad",
          400: "#6f8d85",
          500: "#4f6c65",
          600: "#37514b",
          700: "#263935",
          800: "#172321",
          900: "#0e1715"
        },
        mint: "#7ef0c8",
        coral: "#ff6b4a",
        sand: "#f5efe3",
        surface: "#f5f6fa",
        night: "#111113",
        panel: "#1e1e22",
        amber: {
          50: "#fffbeb",
          100: "#fef3c7",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706"
        },
        violet: {
          100: "#ede9fe",
          500: "#8b5cf6",
          600: "#7c3aed"
        }
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-md": "0 4px 12px rgba(0,0,0,0.08)",
        glow: "0 0 0 3px rgba(255, 107, 74, 0.12)"
      },
      backgroundImage: {
        glow: "none"
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      animation: {
        rise: "rise 500ms ease-out forwards"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
} satisfies Config;

