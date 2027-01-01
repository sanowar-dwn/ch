/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#0D1716",
        white: "#FFFFFF",
        forest: {
          DEFAULT: "#024B42",
          50: "#EFFAF8",
          100: "#D7F4EF",
          200: "#B0E8DF",
          300: "#7AD6C9",
          400: "#3FBCAE",
          500: "#159B8E",
          600: "#067A6E",
          700: "#046157",
          800: "#024B42",
          900: "#013A33",
          950: "#012823",
        },
        teal: {
          DEFAULT: "#008C90",
          light: "#12A8AC",
          dark: "#006E72",
        },
        aqua: {
          DEFAULT: "#12D6CA",
          pill: "#9DF8F1",
          glow: "#C4FBF6",
          soft: "#E7FAFA",
          mist: "#F3FCFB",
          border: "#CCEAE6",
        },
        mint: {
          DEFAULT: "#9DF8F1",
          vivid: "#12D6CA",
          dim: "rgba(157, 248, 241, 0.22)",
        },
        ink: {
          DEFAULT: "#0D1716",
          950: "#08100F",
          900: "#0D1716",
          800: "#182826",
          700: "#283D3A",
          600: "#405854",
          500: "#5A736F",
          400: "#7B938F",
          300: "#A5BAB6",
          200: "#CFE1DE",
          150: "#E0EEEC",
          100: "#EDF6F5",
          50: "#F5FBFB",
        },
      },
      fontFamily: {
        display: ['"Poppins"', '"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        editorial: "1340px",
      },
      letterSpacing: {
        tightest: "-0.025em",
        editorial: "-0.018em",
        index: "0.08em",
      },
      boxShadow: {
        brand: "0 10px 30px -12px rgba(2, 75, 66, 0.10), 0 2px 8px -2px rgba(2, 75, 66, 0.05)",
        "brand-lg": "0 20px 45px -16px rgba(2, 75, 66, 0.16), 0 4px 14px -4px rgba(0, 140, 144, 0.08)",
        "aqua-glow": "0 14px 36px -10px rgba(18, 214, 202, 0.28)",
      },
      backgroundImage: {
        "brand-wash": "linear-gradient(180deg, #FFFFFF 0%, #F4FCFB 65%, #E7FAFA 100%)",
        "brand-hero": "radial-gradient(ellipse 70% 55% at 50% 60%, rgba(157, 248, 241, 0.34) 0%, rgba(231, 250, 250, 0.12) 55%, rgba(255, 255, 255, 0) 100%)",
        "forest-gradient": "linear-gradient(135deg, #024B42 0%, #013A33 60%, #012823 100%)",
      },
    },
  },
  plugins: [],
};
