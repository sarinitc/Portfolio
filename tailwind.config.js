/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#38bdf8"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.8)"
      }
    }
  },
  plugins: []
};

