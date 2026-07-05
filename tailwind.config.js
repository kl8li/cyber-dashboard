/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0a1628",
          800: "#0f1f3a",
          700: "#152d4a",
          600: "#1a3a5c",
        },
        royal: {
          500: "#2563eb",
          400: "#3b82f6",
          300: "#60a5fa",
        },
        cyan: {
          400: "#22d3ee",
          300: "#67e8f9",
        },
        "saudi-green": "#1b8a4b",
        "saudi-green-light": "#22c55e",
        gold: "#f59e0b",
        glass: "rgba(255, 255, 255, 0.08)",
        "glass-border": "rgba(255, 255, 255, 0.12)",
      },
      fontFamily: {
        arabic: ["Tahoma", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};
