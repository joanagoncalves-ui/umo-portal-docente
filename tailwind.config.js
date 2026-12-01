/** @type {import('tailwindcss').Config} */
// Identidade visual DOCENTE 90 — cores do vídeo institucional UMO (modo escuro)
// blue   = azul-marinho/índigo (superfícies) e azul-violeta (botões principais)
// indigo = violeta-azulado (acentos)
// cyan   = ciano luminoso (destaques)
// teal   = turquesa (cartões de vidro, sucesso)
// slate  = neutros invertidos para fundo escuro (50 = escuro, 900 = claro)
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        blue: {
          50: "#1b2259", 100: "#252d70", 200: "#323b8c", 300: "#4450b3", 400: "#5a63d6",
          500: "#6a5cf6", 600: "#5d4ff2", 700: "#5446e8", 800: "#4337c9", 900: "#0f1642", 950: "#090d2c"
        },
        indigo: {
          50: "#1f1c5e", 100: "#2a2679", 200: "#c6c0ff", 300: "#aaa2ff", 400: "#8a7bff",
          500: "#6d5dfc", 600: "#5b4cf5", 700: "#4c3ddb", 800: "#3e32b0", 900: "#2f2785", 950: "#1c1650"
        },
        cyan: {
          50: "#e8fcfd", 100: "#c6f6f9", 200: "#9cf0f5", 300: "#6fe6ef", 400: "#2fd0de",
          500: "#16b3c3", 600: "#128fa0", 700: "#147282", 800: "#185d6a", 900: "#194e5a", 950: "#0a323c"
        },
        teal: {
          50: "#0d2c3a", 100: "#0f3d4b", 200: "#155a68", 300: "#7ce6e0", 400: "#3fd3cf",
          500: "#1fb8b8", 600: "#13999d", 700: "#5ee3dd", 800: "#a6f1ec", 900: "#d2f9f6", 950: "#eafcfb"
        },
        slate: {
          50: "#131a44", 100: "#1a2253", 200: "#263066", 300: "#34407c", 400: "#8590c4",
          500: "#a1aad6", 600: "#bcc3e5", 700: "#d2d7f0", 800: "#e3e6f7", 900: "#f1f3fc", 950: "#ffffff"
        }
      },
      boxShadow: {
        sm: "0 1px 2px rgba(3, 6, 25, 0.35)",
        md: "0 6px 18px -6px rgba(3, 6, 25, 0.55)",
        lg: "0 12px 30px -10px rgba(3, 6, 25, 0.6), 0 0 0 1px rgba(47, 208, 222, 0.06)",
        xl: "0 18px 44px -12px rgba(3, 6, 25, 0.7), 0 0 24px -6px rgba(47, 208, 222, 0.25)"
      }
    }
  },
  plugins: []
};
