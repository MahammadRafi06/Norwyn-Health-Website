import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"
import { routes, languages, url, pageIds } from "@/lib/routing"
import { getSite, products, services, searchIndex } from "@/lib/content"

test("Exported routes, bilingual metadata, public links and section targets", () => {
  const paths = new Map<string, Set<string>>()
  const references = new Set<string>()
  for (const route of routes) {
    const path = url(route.lang, route.id),
      html = readFileSync("out" + path + "index.html", "utf8")
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1])
    expect(new Set(ids).size, path + " duplicate IDs").toBe(ids.length)
    expect(paths.has(path)).toBeFalsy()
    paths.set(path, new Set(ids))
    expect(html).toContain(
      '<html lang="' + route.lang + '" dir="' + (route.lang === "ar" ? "rtl" : "ltr") + '"',
    )
    expect(html).toContain('name="description"')
    const body = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    const visible = body.replace(/<[^>]+>/g, " ")
    expect(visible, path).not.toMatch(
      /[?؟]|\$300,000|401 of 500|399 of 500|Illustrative (?:Scenario|Example)|Evaluation Checklist|مثال توضيحي|قائمة التحقق/,
    )
    for (const [, heading] of body.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)) {
      expect(heading.replace(/<[^>]+>/g, "").trim(), path).not.toMatch(
        /^(?:(?:why|who|what|how|where|which|when)\b|(?:لماذا|كيف|ماذا|هل|متى|ما الذي)\s)/i,
      )
    }
    expect(body, path).not.toMatch(/class="(?:measure-preview|nh-contract|nh-sample|nh-proof)"/)

    expect(html).not.toContain("norwyn.invalid")
    expect(html.match(/<h1[ >]/g), path).toHaveLength(1)
    expect(html).not.toMatch(/(Product Vision|21 Avenue Health|\{north\}|\{east\})/)
    for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
      if (!href.startsWith("/") && !href.startsWith("#"))
        throw new Error("Unexpected destination " + href)
      references.add(href.startsWith("#") ? path + href : href)
    }
  }
  expect(paths.size).toBe(148)
  expect(products.length).toBe(20)
  expect(services.length).toBe(24)
  for (const ref of references) {
    const [path, anchor] = ref.split("#")
    expect(paths.has(path), ref).toBeTruthy()
    if (anchor) expect(paths.get(path)?.has(anchor), ref).toBeTruthy()
  }
  for (const lang of languages) {
    const index = JSON.parse(readFileSync("out/search/" + lang + ".json", "utf8"))
    expect(index).toEqual(searchIndex(lang))
    for (const id of pageIds) {
      const site = getSite({ id, lang })
      expect(site.title(id), id).not.toBe(id)
      if (site.section === "products") {
        const item = site.items[id]!
        expect(item.product).toMatch(/^NorwynOne /)
        expect(item.points).toHaveLength(3)
        const html = readFileSync("out" + site.href(id) + "index.html", "utf8")
        expect(html).not.toMatch(
          /class="nh-status"|Planned product|منتج قيد التخطيط|Review Requirements/i,
        )
        expect(html).toContain('href="#use-case"')
        const content = site.c.offering[id as keyof typeof site.c.offering]
        expect(content).toHaveProperty("highlights", expect.arrayContaining([expect.any(String)]))
        expect((content as { highlights: string[] }).highlights).toHaveLength(3)
        for (const key of ["source", "result", "users", "featureTitle"]) {
          expect(content, site.title(id)).toHaveProperty(key, expect.any(String))
        }
      }
      if (site.section === "services") expect(site.items[id]?.delivery).toBeTruthy()
    }
  }
})
for (const lang of languages) {
  test(lang + " renders every page at desktop and phone widths", async ({ page }) => {
    const failures: string[] = []
    page.on("pageerror", (e) => failures.push(e.message))
    page.on("response", (r) => {
      if (r.status() >= 400) failures.push(r.url())
    })
    page.on("console", (e) => {
      if (e.type() === "error") failures.push(e.text())
    })
    for (const id of pageIds) {
      const path = url(lang, id)
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      for (const width of [1440, 390]) {
        if (width === 390) await page.setViewportSize({ width, height: 844 })
        const result = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          title: document.querySelector("h1")?.textContent,
          lang: document.documentElement.lang,
        }))
        expect.soft(result.width, path).toBe(width)
        expect.soft(result.lang, path).toBe(lang)
        expect.soft(result.title?.trim(), path).toBeTruthy()
      }
    }
    expect(failures).toEqual([])
  })
  test(lang + " missing routes return a branded 404", async ({ page }) => {
    const response = await page.goto(url(lang, "home") + "missing-page/")
    expect(response?.status()).toBe(404)
    await expect(page.locator("h1")).toHaveText(getSite({ lang, id: "error" }).documentTitle)
  })
}
