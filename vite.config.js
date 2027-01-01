import { defineConfig } from "vite";
import { makePages } from "./tools/pages.mjs";
/** Plain script and stylesheet tags, so the page also works inside a sandboxed frame. */
const plain = { name: "plain", transformIndexHtml: { order: /** @type {const} */ ("post"), handler: (/** @type {string} */ h) => h.replace(/ crossorigin(?=[ >])/g, "").replace(/<script type="module"/g, "<script defer") } };
export default defineConfig({ base: "./", plugins: [plain], build: { rolldownOptions: { input: makePages(), output: { entryFileNames: "assets/[name].js", chunkFileNames: "assets/[name].js", assetFileNames: "assets/[name][extname]" } }, assetsInlineLimit: 2048 } });
