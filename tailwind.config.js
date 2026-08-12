/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF9F4",
        paper: "#FFFFFF",
        ink: "#1B1A18",
        stone: "#8A8378",
        brass: {
          DEFAULT: "#B8894A",
          light: "#D9B67C",
          dark: "#8F6432",
        },
        oxblood: {
          DEFAULT: "#6E2C3B",
          light: "#8A3C4D",
          dark: "#4E1E29",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      backgroundImage: {
        "arc-gradient": "linear-gradient(90deg, #B8894A 0%, #D9B67C 50%, #6E2C3B 100%)",
        "sunrise": "radial-gradient(circle at 50% 120%, #F4E4C8 0%, #FBF9F4 55%, #FFFFFF 100%)",
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(24px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        drift: "drift 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        spinSlow: "spinSlow 30s linear infinite",
      },
    },
  },
  plugins: [],
};
