/** @type {import('tailwindcss').Config} */
// Identidade visual DOCENTE 90 — "Aurora"
// blue  = violeta-índigo (cor principal)
// teal  = menta (sucesso, conclusão, destaques)
// cyan  = magenta suave (só em gradientes)
// slate = neutros ligeiramente frios
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        blue: {
          50: "#f4f2ff", 100: "#ebe7ff", 200: "#d7cfff", 300: "#b8a9ff", 400: "#957bff",
          500: "#7552fa", 600: "#6236ec", 700: "#5227cf", 800: "#4321a8", 900: "#371d86", 950: "#21105a"
        },
        indigo: {
          50: "#f4f2ff", 100: "#ebe7ff", 200: "#d7cfff", 300: "#b8a9ff", 400: "#957bff",
          500: "#7552fa", 600: "#6236ec", 700: "#5227cf", 800: "#4321a8", 900: "#371d86", 950: "#21105a"
        },
        teal: {
          50: "#ecfdf6", 100: "#d1fae9", 200: "#a6f3d5", 300: "#6de7bd", 400: "#34d1a0",
          500: "#10b788", 600: "#05956f", 700: "#06775b", 800: "#095e4a", 900: "#094d3e", 950: "#032b23"
        },
        cyan: {
          50: "#fdf2fb", 100: "#fbe6f8", 200: "#f8cdf1", 300: "#f3a5e4", 400: "#eb70d0",
          500: "#de47ba", 600: "#c42c9c", 700: "#a3207f", 800: "#861d69", 900: "#6f1d58", 950: "#470833"
        },
        slate: {
          50: "#f7f7fb", 100: "#efeff6", 200: "#e2e2ed", 300: "#cbcbdc", 400: "#9898b0",
          500: "#6c6c86", 600: "#53536b", 700: "#424257", 800: "#2c2c3d", 900: "#1c1c2b", 950: "#10101b"
        }
      },
      boxShadow: {
        sm: "0 1px 2px rgba(33, 16, 90, 0.05)",
        md: "0 6px 20px -6px rgba(33, 16, 90, 0.14)",
        lg: "0 12px 32px -8px rgba(33, 16, 90, 0.18)",
        xl: "0 20px 44px -12px rgba(33, 16, 90, 0.25)"
      }
    }
  },
  plugins: []
};
