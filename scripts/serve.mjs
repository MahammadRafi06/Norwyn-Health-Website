import { createServer } from "node:http"
import { stat, realpath } from "node:fs/promises"
import { createReadStream } from "node:fs"
import { extname, resolve, sep } from "node:path"
import { pipeline } from "node:stream/promises"

const root = await realpath("out")
const port = Number(process.env.PORT ?? 3000)
const types = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
}
const inside = (path) => path.startsWith(root + sep)
async function locate(path) {
  const target = await realpath(resolve(root, "." + path))
  if (!inside(target) && target !== root) throw new Error("Invalid path")
  const file = (await stat(target)).isDirectory()
    ? await realpath(resolve(target, "index.html"))
    : target
  if (!inside(file) || !(await stat(file)).isFile()) throw new Error("File not found")
  return file
}
export const server = createServer(async (req, res) => {
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" }).end()
    return
  }
  let path
  try {
    path = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
  } catch {
    res.writeHead(400).end()
    return
  }
  let file,
    status = 200
  try {
    file = await locate(path)
  } catch {
    file = resolve(root, path.startsWith("/ar/") ? "ar/404.html" : "404.html")
    status = 404
  }
  res.writeHead(status, {
    "Content-Type": types[extname(file)] ?? "application/octet-stream",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  })
  if (req.method === "HEAD") {
    res.end()
    return
  }
  try {
    await pipeline(createReadStream(file), res)
  } catch {
    res.destroy()
  }
})
server.listen(port, "127.0.0.1", () =>
  console.log("Norwyn Health is available at http://127.0.0.1:" + port),
)
