/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#FFFFFF",
        mint: {
          DEFAULT: "#07ECC5",
          dim: "rgba(7, 236, 197, 0.14)",
        },
        ink: {
          DEFAULT: "#000000",
          950: "#0A0A0A",
          900: "#121212",
          800: "#1C1C1C",
          700: "#2B2B2B",
          600: "#404040",
          500: "#595959",
          400: "#767676",
          300: "#A3A3A3",
          200: "#D4D4D4",
          150: "#E5E5E5",
          100: "#EFEFEF",
          50: "#F7F7F7",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "-apple-system", "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        editorial: "1380px",
      },
      letterSpacing: {
        tightest: "-0.038em",
        editorial: "-0.025em",
        index: "0.14em",
      },
    },
  },
  plugins: [],
};
