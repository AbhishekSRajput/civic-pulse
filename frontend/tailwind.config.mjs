/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'media',
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./lib/**/*.{js,jsx,ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#0d9488",
          light: "#f0fdfa",
          hover: "#0f766e"
        }
      },
      fontFamily: {
        ui: ['"Space Grotesk"', '"Trebuchet MS"', '"Segoe UI"', "sans-serif"],
        body: ['"Merriweather"', '"Palatino Linotype"', '"Book Antiqua"', "serif"]
      },
      maxWidth: {
        feed: "1280px"
      }
    }
  },
  plugins: []
};

export default config;
