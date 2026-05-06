/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0B0F19",
          accent: "#00C2FF",
          secondary: "#7B61FF",
          cloud: "#F3F6FC"
        }
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 70px -30px rgba(0, 194, 255, 0.65)"
      }
    }
  },
  plugins: []
};
