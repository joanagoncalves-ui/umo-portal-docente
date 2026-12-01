/** @type {import('tailwindcss').Config} */
// Identidade visual DOCENTE 90 — "Institucional"
// blue  = azul-petróleo (cor principal)
// cyan  = dourado (detalhes e destaques)
// teal  = verde sóbrio (sucesso, conclusão)
// slate = neutros quentes
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        blue: {
          50: "#eef6f7", 100: "#d6eaed", 200: "#afd5db", 300: "#7fb9c3", 400: "#4c96a4",
          500: "#2f7a89", 600: "#246373", 700: "#1f5161", 800: "#1b4351", 900: "#163844", 950: "#0c232c"
        },
        indigo: {
          50: "#eef6f7", 100: "#d6eaed", 200: "#afd5db", 300: "#7fb9c3", 400: "#4c96a4",
          500: "#2f7a89", 600: "#246373", 700: "#1f5161", 800: "#1b4351", 900: "#163844", 950: "#0c232c"
        },
        cyan: {
          50: "#fbf8ef", 100: "#f5edd4", 200: "#ebd9a8", 300: "#dfc177", 400: "#d3aa52",
          500: "#c4923b", 600: "#a97630", 700: "#875b2a", 800: "#714b28", 900: "#604025", 950: "#372112"
        },
        teal: {
          50: "#f0f7f3", 100: "#dbeee2", 200: "#badec8", 300: "#8dc6a6", 400: "#5da880",
          500: "#3c8c64", 600: "#2b704f", 700: "#235a41", 800: "#1e4836", 900: "#1a3c2e", 950: "#0d211a"
        },
        slate: {
          50: "#f7f7f5", 100: "#efeeea", 200: "#e3e1db", 300: "#cdcac2", 400: "#9d998f",
          500: "#706c63", 600: "#58554d", 700: "#46433d", 800: "#2f2d29", 900: "#1f1e1b", 950: "#12110f"
        }
      },
      boxShadow: {
        sm: "0 1px 2px rgba(12, 35, 44, 0.05)",
        md: "0 4px 14px -4px rgba(12, 35, 44, 0.10)",
        lg: "0 10px 24px -8px rgba(12, 35, 44, 0.14)",
        xl: "0 16px 36px -12px rgba(12, 35, 44, 0.20)"
      }
    }
  },
  plugins: []
};
