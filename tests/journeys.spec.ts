import { test, expect } from "@playwright/test"
import { languages, url } from "@/lib/routing"
import { slides, productUse, practices } from "@/content/site"
import { getSite } from "@/lib/content"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
for (const lang of languages) {
  const other = lang === "en" ? "ar" : "en"
  const site = getSite({ lang, id: "home" }),
    { href, u } = site
  test(lang + " hero, keyboard, illustrated rates and expertise", async ({ page }) => {
    await page.goto(href("home"))
    for (const [i, slide] of slides.entries()) {
      await page.locator('[data-jump="' + i + '"]').click()
      await expect(page.locator(".feature-links a").first()).toHaveAttribute("href", href(slide.primary))
      await expect(page.locator(".feature-links a").last()).toHaveAttribute(
        "href",
        href(slide.secondary),
      )
    }
    await page.keyboard.press(lang === "en" ? "ArrowRight" : "ArrowLeft")
    await expect(page.locator(".spotlight")).toHaveAttribute("data-view", "0")
    for (const i of [1, 0]) {
      await page.locator('[data-version="' + i + '"]').click()
      await expect(page.locator(".measure-result dd")).toHaveText(
        i ? ["500", "400", "100"] : ["500", "385", "115"],
      )
      await expect(page.locator(".measure-result strong")).toContainText(i ? "80" : "77")
    }
    for (const [i, scene] of ["software", "analysis", "informatics", "development", "cloud"].entries()) {
      if (i) await page.locator(".expertise summary").nth(i).press("Enter")
      await expect(page.locator(".expertise-photo")).toHaveAttribute("data-photo", scene)
      await expect(page.locator(".expertise details[open]")).toHaveCount(1)
    }
  })
  test(lang + " catalogue and cross-language search", async ({ page }) => {
    await page.goto(href("products"))
    for (const [id, items] of Object.entries(productUse)) {
      await page.selectOption("#use", id)
      await expect(page.locator("[data-item]:visible")).toHaveCount(items.length)
    }
    await page.locator("[data-clear-filter]").click()
    await page.selectOption("#area", "finance")
    await expect(page.locator("[data-item]:visible")).toHaveCount(4)
    await page.locator(".open-find").click()
    await page.fill("#query", "zzzz5453")
    await expect(page.locator(".search-recovery a")).toHaveCount(3)
    await page.locator("[data-reset]").click()
    await page.fill("#query", "Norwyn One Risk")
    await expect(page.locator(".search-results a").first()).toHaveAttribute(
      "href",
      href("riskAdjustment"),
    )
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL(href("riskAdjustment"))
    await page.locator(".solution-cta a").click()
    await expect(page.locator("#field-interest")).toHaveValue("riskAdjustment")
    await expect(page.locator("#demo-name")).toHaveText(u.salesContact)
  })
  test(lang + " service inquiry, language change and form validation stay local", async ({ page }) => {
    await page.goto(href("services"))
    await page.locator("[data-case='1']").click()
    await expect(page.locator("#case-1")).toBeVisible()
    await page.locator("[data-service=claims]").click()
    await page.locator(".detail-rail .button").click()
    await expect(page.locator("#demo-name")).toHaveText(u.serviceContact)
    await expect(page.locator("#field-interest")).toHaveValue("claims")
    await page.fill("#field-name", "Fictional")
    await page.locator(".masthead .language").click()
    await expect(page).toHaveURL(url(other, "home", "interest-claims"))
    await expect(page.locator("#field-interest")).toHaveValue("claims")
    await expect(page.locator("#field-name")).toHaveValue("")
    const submissions: string[] = []
    page.on("request", (r) => {
      if (r.method() !== "GET" || r.url().includes("example.invalid")) submissions.push(r.url())
    })
    await page.locator(".submit").click()
    await expect(page.locator(".form-errors a")).toHaveCount(3)
    await page.fill("#field-name", "Example")
    await page.fill("#field-email", "example@example.invalid")
    await page.fill("#field-organisation", "Review")
    await page.locator(".submit").click()
    await expect(page.locator(".receipt")).toBeVisible()
    await expect(page.locator("#field-email")).toHaveValue("")
    expect(submissions).toEqual([])
  })
  test(lang + " mobile menu, public anchors and payer demonstration", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(href("home"))
    await page.locator(".drawer").click()
    await page.locator(".subnav summary").nth(1).click()
    await expect(page.locator(".subnav[open]")).toHaveCount(1)
    await page.keyboard.press("Escape")
    await expect(page.locator(".subnav[open]")).toHaveCount(0)
    await page.locator(".mobile-request a").click()
    await expect(page.locator("#demo-name")).toHaveText(u.contact)
    await page.goto(href("payers"))
    await page.locator(".buyer-actions .primary").click()
    await expect(page.locator("#field-interest")).toHaveValue("")
    await expect(page.locator("#demo-name")).toHaveText(site.c.contact.title)
    await page.goto(href("services", practices[1].id))
    await page.locator(".masthead .language").click()
    await expect(page).toHaveURL(url(other, "services", practices[1].id))
  })
  test(
    lang + " offline file supports navigation without a network connection",
    async ({ page, context }) => {
      const requests: string[] = []
      page.on("request", (r) => {
        if (/^https?:/.test(r.url())) requests.push(r.url())
      })
      await context.setOffline(true)
      await page.goto(
        pathToFileURL(resolve("artifacts/Norwyn-Health-Nextjs-" + lang.toUpperCase() + ".html")).href,
      )
      await expect(page.locator("html")).toHaveAttribute("lang", lang)
      await page.locator(".feature-links .button").click()
      await expect(page.locator(".catalogue")).toBeVisible()
      await page.locator("[data-item=measure]").click()
      await page.locator(".solution-cta a").click()
      await expect(page.locator("#field-interest")).toHaveValue("measure")
      await page.locator(".masthead .language").click()
      await expect(page.locator("html")).toHaveAttribute("lang", other)
      await expect(page.locator("#field-interest")).toHaveValue("measure")
      await page.locator(".open-find").click()
      await page.fill("#query", "RCM")
      await expect(page.locator(".search-results a").first()).toHaveAttribute("href", url(other, "rcm"))
      expect(requests).toEqual([])
    },
  )
}
