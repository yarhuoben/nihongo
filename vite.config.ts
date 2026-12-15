import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/** Vite dev 会给动态 import 的 .mjs 加 ?import，但 public/*.mjs 禁止作为源码模块转换。 */
function ortPublicMjsPlugin(): Plugin {
  return {
    name: "ort-public-mjs-import",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url;
        if (!url) {
          next();
          return;
        }
        const questionIndex = url.indexOf("?");
        if (questionIndex === -1) {
          next();
          return;
        }
        const pathname = url.slice(0, questionIndex);
        if (!pathname.startsWith("/ort/") || !pathname.endsWith(".mjs")) {
          next();
          return;
        }
        const params = url.slice(questionIndex + 1).split("&").filter((param) => param !== "import");
        req.url = params.length > 0 ? `${pathname}?${params.join("&")}` : pathname;
        next();
      });
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/nihongo/" : "/",
  plugins: [react(), tailwindcss(), ortPublicMjsPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 3000,
  },
}));
