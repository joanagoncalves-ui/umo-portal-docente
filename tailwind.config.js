/** @type {import('tailwindcss').Config} */
// Identidade visual DOCENTE 90 — cores do vídeo institucional UMO, versão clara
// blue   = azul-violeta (cor principal, botões)
// indigo = índigo (acentos)
// cyan   = ciano luminoso (destaques)
// teal   = verde-água (sucesso, conclusão)
// slate  = neutros frios com toque lilás
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["\"Plus Jakarta Sans\"", "system-ui", "sans-serif"],
        display: ["Outfit", "\"Plus Jakarta Sans\"", "system-ui", "sans-serif"]
      },
      colors: {
        blue: {
          50: "#f3f2ff", 100: "#e8e6ff", 200: "#d3cfff", 300: "#b3acff", 400: "#8f84ff",
          500: "#7364fb", 600: "#5d4ff2", 700: "#5143e0", 800: "#4337bf", 900: "#382e9a", 950: "#221c5e"
        },
        indigo: {
          50: "#eef0ff", 100: "#e0e3ff", 200: "#c7cbfe", 300: "#a5a9fc", 400: "#8183f8",
          500: "#6366f1", 600: "#5450e6", 700: "#4740cb", 800: "#3b35a4", 900: "#343282", 950: "#1f1d4c"
        },
        cyan: {
          50: "#ecfeff", 100: "#cffafe", 200: "#a5f3fc", 300: "#67e8f9", 400: "#2fd0de",
          500: "#12b5c6", 600: "#0b91a6", 700: "#0f7487", 800: "#155e6e", 900: "#164e5c", 950: "#083344"
        },
        teal: {
          50: "#effdf9", 100: "#c9f8ea", 200: "#95efd6", 300: "#5ce0be", 400: "#2bc9a3",
          500: "#12ad8a", 600: "#0a8c72", 700: "#0c705d", 800: "#0f594b", 900: "#114a3f", 950: "#032b25"
        },
        slate: {
          50: "#f7f7fc", 100: "#eff0f8", 200: "#e2e4f0", 300: "#cdd0e2", 400: "#9a9fbd",
          500: "#6c7193", 600: "#535878", 700: "#41455f", 800: "#2c2f45", 900: "#1c1e33", 950: "#10111f"
        }
      },
      boxShadow: {
        sm: "0 1px 2px rgba(56, 46, 154, 0.06)",
        md: "0 4px 14px -4px rgba(56, 46, 154, 0.12)",
        lg: "0 10px 26px -8px rgba(56, 46, 154, 0.16)",
        xl: "0 16px 38px -12px rgba(56, 46, 154, 0.22)"
      }
    }
  },
  plugins: []
};
