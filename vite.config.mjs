import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// Le point d'entrée existant (src/index.js) contient du JSX, comme sous
// Create React App. Vite 8 ne lit le JSX que dans les fichiers .jsx :
// ce micro-plugin déclare les fichiers .js de src/ comme du JSX côté
// outillage, sans renommer ni modifier le code applicatif.
const jsxInJs = {
  name: "kasa-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    if (/\/src\/[^/]+\.js$/.test(id)) {
      return transformWithOxc(code, id, {
        lang: "jsx",
        jsx: { runtime: "automatic" },
      });
    }
    return null;
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [jsxInJs, react()],
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        ".js": "jsx",
      },
    },
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  build: {
    // Même dossier de sortie que Create React App.
    outDir: "build",
  },
});
