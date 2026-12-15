import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
/** Vite dev 会给动态 import 的 .mjs 加 ?import，但 public/*.mjs 禁止作为源码模块转换。 */
function ortPublicMjsPlugin() {
    return {
        name: "ort-public-mjs-import",
        configureServer: function (server) {
            server.middlewares.use(function (req, _res, next) {
                var url = req.url;
                if (!url) {
                    next();
                    return;
                }
                var questionIndex = url.indexOf("?");
                if (questionIndex === -1) {
                    next();
                    return;
                }
                var pathname = url.slice(0, questionIndex);
                if (!pathname.startsWith("/ort/") || !pathname.endsWith(".mjs")) {
                    next();
                    return;
                }
                var params = url.slice(questionIndex + 1).split("&").filter(function (param) { return param !== "import"; });
                req.url = params.length > 0 ? "".concat(pathname, "?").concat(params.join("&")) : pathname;
                next();
            });
        },
    };
}
export default defineConfig({
    plugins: [react(), tailwindcss(), ortPublicMjsPlugin()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL(".", import.meta.url)),
        },
    },
    server: {
        port: 3000,
    },
});
