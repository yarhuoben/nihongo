import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig, loadEnv, type Plugin } from "vite";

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

function normalizeBase(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const base = normalizeBase(env.VITE_BASE_PATH);

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      ortPublicMjsPlugin(),
      VitePWA({
        registerType: "autoUpdate",
        manifest: {
          name: "霓虹档案 · 日语学习",
          short_name: "霓虹档案",
          description: "霓虹档案 · 日语学习练习",
          lang: "zh-CN",
          theme_color: "#72DAFF",
          background_color: "#eaf4fb",
          display: "standalone",
          start_url: base,
          scope: base,
          icons: [
            { src: `${base}brand/icon-192.png`, sizes: "192x192", type: "image/png" },
            { src: `${base}brand/icon-512.png`, sizes: "512x512", type: "image/png" },
            { src: `${base}brand/icon-512-maskable.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{html,js,css,ico,png,svg}"],
          globIgnores: ["ba/**", "audio/**", "models/**", "ort/**", "brand/logo*.png"],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: `${base}index.html`,
          runtimeCaching: [
            {
              urlPattern: /\/audio\/.*\.(mp3|wav)$/i,
              handler: "CacheFirst",
              options: {
                cacheName: "song-audio",
                expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              urlPattern: /\.(wasm|onnx|mjs)$|\/models\/labels\.json$/i,
              handler: "CacheFirst",
              options: {
                cacheName: "ort-assets",
                expiration: { maxEntries: 20 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              urlPattern: /\/ba\/.*\.(png|js|css|svg)$/i,
              handler: "StaleWhileRevalidate",
              options: {
                cacheName: "ba-assets",
                expiration: { maxEntries: 100 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: 3000,
    },
  };
});
