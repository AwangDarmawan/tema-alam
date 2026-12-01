/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs: {
        min: "320px",
        max: "359px",
      },

      xe: {
        min: "360px",
        max: "399px",
      },

      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    extend: {
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        motterdam: ["Motterdam", "cursive"],
        reem: ["Reem Kufi", "sans-serif"],
        leborn: ["LeBorn Demo", "cursive"],
        roboto: ["Roboto", "sans-serif"],
        signate: ["TheSignate", "cursive"],
      },
    },
  },
  plugins: [],
};
