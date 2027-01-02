import { build } from "esbuild"
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises"
import { resolve, extname } from "node:path"
import { screenPath, screenSizes } from "../src/content/screens.ts"

const licenses = (
  await Promise.all(
    ["inter", "dmsans", "alexandria"].map((name) =>
      readFile("public/fonts/" + name + "-OFL.txt", "utf8"),
    ),
  )
)
  .map((text) => text.trim())
  .join("\n\n")
const assets = {}
const types = { ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml" }
async function add(path) {
  const mime = types[extname(path)]
  if (mime) assets[path] = "data:" + mime + ";base64," + (await readFile("public" + path, "base64"))
}
for (const folder of ["photos", "fonts"]) {
  for (const file of await readdir("public/" + folder)) await add("/" + folder + "/" + file)
}
await add("/mark.svg")
const screens = [
  ...new Set(
    Object.keys(screenSizes).flatMap((name) => [screenPath(name, "en"), screenPath(name, "ar")]),
  ),
]
for (const screen of screens) await add(screen)
const bundle = await build({
  entryPoints: ["scripts/offline/reader.tsx"],
  write: false,
  bundle: true,
  platform: "browser",
  jsx: "automatic",
  target: "es2022",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  alias: { "next/image": resolve("scripts/offline/image.tsx") },
})
const js = bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script")
const styles = await build({
  entryPoints: ["src/styles/index.css"],
  write: false,
  bundle: true,
  external: ["/photos/*", "/fonts/*"],
  minify: true,
})
const css = styles.outputFiles[0].text.replace(/url\(["']?(\/[^"')]+)["']?\)/g, (_, path) => {
  if (!assets[path]) throw new Error("Missing artwork " + path)
  return "url(" + assets[path] + ")"
})
await mkdir("artifacts", { recursive: true })
// Store each screenshot once, even when multiple pages use it.
const inline = new Set(["/mark.svg", ...screens])
const embedded = Object.fromEntries([...inline].map((path) => [path, assets[path]]))
for (const lang of ["en", "ar"]) {
  const name = "artifacts/Norwyn-Health-Nextjs-" + lang.toUpperCase() + ".html"
  const html = `<!doctype html><html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
 <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Norwyn Health</title><link rel="icon" href="${assets["/mark.svg"]}"><style>${css}</style></head>
 <body><div id="app"></div><script type="text/plain" id="font-licenses">${licenses}</script><script>window.norwynAssets=${JSON.stringify(embedded)};</script><script>${js}</script></body></html>`
  await writeFile(name, html)
  console.log(name)
}
