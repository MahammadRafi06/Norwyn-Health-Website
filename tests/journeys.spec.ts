import { test, expect } from "@playwright/test"
import { languages, url } from "@/lib/routing"
import { productUse, practices } from "@/content/site"
import { getSite } from "@/lib/content"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
for (const lang of languages) {
  const other = lang === "en" ? "ar" : "en"
  const site = getSite({ lang, id: "home" }),
    { href, u } = site
  test(lang + " homepage feature navigation and keyboard access to app screens", async ({ page }) => {
    await page.goto(href("home"))
    await expect(page.locator(".nh-hero h1")).toContainText(site.v.heroA)
    await expect(page.locator(".feature-links a").first()).toHaveAttribute("href", href("products"))
    await expect(page.locator(".feature-links a").last()).toHaveAttribute("href", href("services"))
    await expect(page.locator(".nh-groups article")).toHaveCount(6)
    await expect(page.locator(".nh-copy > p")).toHaveText(site.v.heroText)
    await expect(page.locator('.nh-practices a[href$="#fhir-integration"]')).toHaveCount(1)
    const panel = page.locator(".nh-example")
    const feature = lang === "ar" ? site.v.qualityFeature : site.v.contractFeature
    const screens =
      lang === "ar"
        ? (["campaign-results", "measure-library"] as const)
        : (["vbc-initial", "vbc-corrected"] as const)
    await expect(panel.locator("h2")).toHaveText(feature.title)
    await expect(panel.locator("p")).toHaveText(feature.description)
    const buttons = panel.locator("figcaption .app-step button")
    await buttons.last().press("Enter")
    await expect(panel.locator(".app-caption strong")).toHaveText(site.c.screens.views[screens[1]][0])
    await buttons.first().press("Space")
    await expect(panel.locator(".app-caption strong")).toHaveText(site.c.screens.views[screens[0]][0])
    await panel.locator(".jump").click()
    await expect(page).toHaveURL(href(lang === "ar" ? "measure" : "contracts"))
  })
  test(lang + " regional priorities, company navigation and product guides", async ({ page }) => {
    await page.goto(href("home"))
    const first = lang === "ar" ? "gulf" : "us"
    await expect(page.locator(".nh-hero .nh-markets a").first()).toHaveAttribute("href", href(first))
    await page.locator(".subnav summary").last().click()
    await page.locator(".subnav[open] a[href='" + href(first) + "']").click()
    await expect(page).toHaveURL(href(first))
    await page
      .locator("footer a[href='" + href("platform") + "']")
      .first()
      .click()
    await expect(page.locator(".nh-architecture li")).toHaveCount(4)
    await expect(page.locator(".page-mast .app-screens")).toBeVisible()
    await page.goto(href("updates"))
    await expect(page.locator(".nh-guide")).toHaveCount(site.v.guides.length)
    await page.locator(".detail-rail a[href='#guide-contracts']").click()
    await page.locator("#guide-contracts .jump").click()
    await expect(page).toHaveURL(href("contracts"))
    await page.locator(".nh-anchors a[href='#use-case']").click()
    await page.locator(".nh-example figcaption .app-step button").last().click()
    await expect(page.locator(".nh-example .app-caption strong")).toHaveText(
      site.c.screens.views["vbc-corrected"][0],
    )
  })
  test(lang + " catalogue and cross-language search", async ({ page }) => {
    await page.goto(href("products"))
    await expect(page.locator(".catalogue select")).toHaveCount(2)
    await expect(page.locator(".directory [data-item]")).toHaveCount(20)
    await expect(page.locator(".nh-status,#evaluation")).toHaveCount(0)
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
    await expect(page).toHaveURL(href("riskAdjustment", "use-case"))
    await page.locator(".masthead .actions .primary").click()
    await expect(page.locator("#field-interest")).toHaveValue("riskAdjustment")
    await expect(page.locator("#demo-name")).toHaveText(site.c.contact.title)
    await expect(page.locator(".nh-inquiry li")).toHaveText(site.c.offering.riskAdjustment.highlights)
    await page.locator(".submit").click()
    await expect(page).toHaveURL(href("riskAdjustment"))
  })
  test(
    lang + " service selection preserves the topic without collecting personal data",
    async ({ page }) => {
      await page.goto(href("services"))
      await page.locator("[data-case='1']").click()
      await expect(page.locator("#case-1")).toBeVisible()
      await page.locator("[data-service=claims]").click()
      await page.locator(".detail-rail .button").click()
      await expect(page.locator("#demo-name")).toHaveText(u.serviceContact)
      await expect(page.locator("#field-interest")).toHaveValue("claims")
      await expect(page.locator(".nh-inquiry li")).toHaveText(
        site.c.offering.claims.points.map(([name]) => name),
      )
      await page.locator(".masthead .language").click()
      await expect(page).toHaveURL(url(other, "contact", "interest-claims"))
      await expect(page.locator("#field-interest")).toHaveValue("claims")
      await expect(page.locator(".demo input, .demo textarea, .demo form")).toHaveCount(0)
      await page.locator(".submit").click()
      await expect(page).toHaveURL(url(other, "claims"))
    },
  )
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
    await page.locator(".page-mast .nh-actions .primary").click()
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
      await page.locator(".feature-links .primary").click()
      await expect(page.locator(".catalogue")).toBeVisible()
      await page.locator("[data-item=measure]").click()
      await page.locator(".masthead .actions .primary").click()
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
