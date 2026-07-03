/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0C110D",
          50: "#F4F5F3",
          100: "#E3E6E1",
          200: "#B9C0B7",
          300: "#8C978A",
          400: "#5C6B5B",
          500: "#33402F",
          600: "#212C1F",
          700: "#171F16",
          800: "#0F150E",
          900: "#0C110D",
        },
        brass: {
          DEFAULT: "#B4884A",
          50: "#FBF6EE",
          100: "#F3E6CE",
          200: "#E4C695",
          300: "#D3A968",
          400: "#C1974F",
          500: "#B4884A",
          600: "#93693A",
          700: "#71502E",
          800: "#4E3821",
          900: "#2E2013",
        },
        forest: {
          DEFAULT: "#23412F",
          50: "#EAF0EB",
          100: "#CCDACE",
          200: "#9FBAA3",
          300: "#699873",
          400: "#3D6B49",
          500: "#23412F",
          600: "#1C3426",
          700: "#15281C",
          800: "#0E1B13",
          900: "#080F0B",
        },
        parchment: {
          DEFAULT: "#F2EEE4",
          soft: "#F8F6EF",
          deep: "#E9E2D1",
        },
        stone: {
          DEFAULT: "#8B8578",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        brass: "0 8px 30px -8px rgba(180, 136, 74, 0.45)",
        panel: "0 24px 60px -20px rgba(12, 17, 13, 0.55)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "80%, 100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) both",
        drift: "drift 6s ease-in-out infinite",
        pulseRing: "pulseRing 2.4s cubic-bezier(0.2,0.6,0.4,1) infinite",
      },
    },
  },
  plugins: [],
};
