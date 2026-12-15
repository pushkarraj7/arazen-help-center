/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#8066D5",
          orange: "#fe8905",
          gray: "#535459",
          purple: "#8066D5",
        },
        ink: "#1c1e21",
        muted: "#65676b",
        page: "#f6f6f9",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "gradient-text": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "gradient-text": "gradient-text 6s linear infinite",
      },
    },
  },
  plugins: [],
};