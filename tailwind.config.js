/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#dcebff",
          200: "#bcd8ff",
          300: "#8cbcff",
          400: "#4f9bf5",
          500: "#1f7ae0",
          600: "#0f5fc2",
          700: "#0b4a9c",
          800: "#0a3a7a",
          900: "#082b5c",
          950: "#051d40",
        },
        ink: "#0b1b33",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(11, 74, 156, 0.25)",
        float: "0 20px 50px -15px rgba(8, 43, 92, 0.35)",
      },
    },
  },
  plugins: [],
};
