import { mkdir, writeFile } from "node:fs/promises"
import { chromium } from "@playwright/test"
import { paths } from "../src/content/site.ts"
import { server } from "./serve.mjs"
import { once } from "node:events"

if (!server.listening) await once(server, "listening")
const origin = "http://127.0.0.1:" + server.address().port
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
const formats = [
  [1440, 900],
  [390, 844],
]
const locales = ["en", "ar"]
const names = {}
const browserErrors = []
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
await mkdir("review", { recursive: true })
async function render(lang, [width, height]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" })
  page.on("pageerror", (err) => browserErrors.push(err.message))
  const prefix = "review/" + lang + "-" + width + "-"
  async function shot(name, fullPage = true) {
    const path = prefix + name + ".png"
    await page.screenshot({ path, fullPage, animations: "disabled" })
  }
  for (const [key, path] of Object.entries(paths)) {
    const url = origin + (lang === "ar" ? "/ar" : "") + path
    await page.goto(url)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        Array.from(document.images, async (img) => {
          img.loading = "eager"
          await img.decode()
        }),
      )
    })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    if (overflow) throw new Error("Overflow at " + width + " on " + url)
    names[lang + key] = (await page.title()).replace(/ \| Norwyn Health$/, "")
    await shot(key)
    if (width === 1440 && ["services", "products", "specifications"].includes(key)) {
      await page.pdf({
        path: "review/" + lang + "-" + key + ".pdf",
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
      })
    }
    if (key === "home") {
      await shot("cover", false)
      for (const [i, name] of ["quality", "payers", "providers"].entries()) {
        await page.locator('[data-jump="' + (i + 1) + '"]').click()
        await page.evaluate(() => window.scrollTo(0, 0))
        await page.waitForTimeout(250)
        await shot("slide-" + name, false)
      }
      await page.locator("[data-version='1']").click()
      await page
        .locator(".evidence-demo")
        .screenshot({ path: prefix + "quality-example.png", animations: "disabled" })
    }
  }
  await page.close()
  console.log("Captured " + lang + " at " + width + "px")
}
try {
  for (const lang of locales) await Promise.all(formats.map((size) => render(lang, size)))
  if (browserErrors.length) throw new Error(browserErrors.join("\n"))
  const table = Object.keys(paths)
    .map(
      (id) =>
        `<tr><th>${escape(names["en" + id])}</th>${locales.map((lang) => formats.map(([w]) => `<td><a href="${lang}-${w}-${id}.png">${w}px</a></td>`).join("")).join("")}<th lang="ar" dir="rtl">${escape(names["ar" + id])}</th></tr>`,
    )
    .join("")
  await writeFile(
    "review/index.html",
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Norwyn Health | Review</title><style>body{color:#043e3b;max-width:1150px;margin:4vw auto;padding:0 24px;font:16px/1.45 system-ui}table{width:100%;border-collapse:collapse}th,td{padding:12px;text-align:start;border-bottom:1px solid #d3dfdb}thead{background:#073f3c;color:white}a{color:#00695f}main{overflow:auto}</style><h1>Norwyn Health</h1><p>English and Arabic page captures from the production build. Select a width to open a full page.</p><main><table><thead><tr><th>Page</th><th colspan="2">English</th><th colspan="2">Arabic</th><th dir="rtl" lang="ar">الصفحة</th></tr></thead><tbody>${table}</tbody></table></main></html>`,
  )
} finally {
  await browser.close()
  server.close()
}
