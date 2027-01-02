import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { languages, pageIds, url } from "@/lib/routing"
import { getSite } from "@/lib/content"
import {
  frameScreens,
  isPair,
  pageScreens,
  screenPath,
  screenSize,
  screenSizes,
} from "@/content/screens"

for (const lang of languages) {
  const copy = getSite({ lang, id: "home" }).c.screens
  const next = lang === "ar" ? "ArrowLeft" : "ArrowRight"
  const previous = lang === "ar" ? "ArrowRight" : "ArrowLeft"

  test(lang + " application screens match their pages and source dimensions", async ({ page }) => {
    const seen = new Set<string>()
    for (const id of pageIds) {
      const screens = pageScreens[id]
      if (!screens) continue
      await page.goto(url(lang, id))
      const gallery = page.locator(id === "home" ? "#inside-norwynone .app-screens" : ".app-screens")
      const image = gallery.locator(".app-frame img")
      await image.first().scrollIntoViewIfNeeded()
      const arrows = gallery.locator("figcaption .app-step button")
      await expect(arrows).toHaveCount(screens.length > 1 ? 2 : 0)
      for (const [i, frame] of screens.entries()) {
        if (i) await arrows.last().click()
        const label = isPair(frame) ? copy.pairs[frame] : copy.views[frame][0]
        await expect(gallery.locator(".app-caption strong")).toHaveText(label)
        const views = frameScreens(frame)
        await expect(image).toHaveCount(views.length)
        for (const [j, screen] of views.entries()) {
          const shot = image.nth(j)
          await expect(shot).toHaveAttribute("src", screenPath(screen, lang))
          await expect(shot).toHaveAttribute("alt", copy.views[screen][1])
          const actual = await shot.evaluate(async (el: HTMLImageElement) => {
            await el.decode()
            return [el.naturalWidth, el.naturalHeight, el.width, el.height]
          })
          expect(actual.slice(0, 2)).toEqual(screenSize(screen, lang))
          expect(actual[2]).toBeGreaterThan(j === 0 ? 300 : 130)
          expect(Math.abs((actual[2] * actual[1]) / actual[0] - actual[3])).toBeLessThan(2)
          seen.add(screen)
        }
      }
    }
    for (const id of ["contracts", "settlementGuide", "home"] as const) {
      if (id === "home" && lang === "ar") continue
      await page.goto(url(lang, id))
      const section = page.locator(".nh-example")
      const image = section.locator(".app-frame img")
      const buttons = section.locator("figcaption .app-step button")
      await image.scrollIntoViewIfNeeded()
      for (const [step, corrected] of [false, true, false].entries()) {
        const screen = corrected ? "vbc-corrected" : "vbc-initial"
        const button = buttons.nth(Number(corrected))
        if (step) await button.click()
        await expect(section.locator(".app-caption strong")).toHaveText(copy.views[screen][0])
        await expect(image).toHaveAttribute("src", screenPath(screen, lang))
        await expect(image).toHaveAttribute("alt", copy.views[screen][1])
        const size = await image.evaluate(async (img: HTMLImageElement) => {
          await img.decode()
          return [img.naturalWidth, img.naturalHeight]
        })
        expect(size).toEqual(screenSizes[screen])
        if (corrected) {
          await section.locator(".app-open").click()
          const dialog = page.getByRole("dialog")
          await expect(dialog).toHaveAccessibleName(copy.views[screen][0])
          await expect(dialog.locator("img")).toHaveAttribute("src", screenPath(screen, lang))
          await page.keyboard.press("Escape")
        }
        seen.add(screen)
      }
    }
    expect([...seen].sort()).toEqual(Object.keys(screenSizes).sort())
  })

  test(lang + " keyboard navigation, zoom, accessibility and focus return", async ({ page }) => {
    await page.goto(url(lang, "measure"))
    const gallery = page.locator(".app-screens")
    const opener = gallery.locator(".app-open")
    await opener.press("Enter")
    const dialog = page.getByRole("dialog")
    await expect(dialog).toHaveAccessibleName(copy.views["campaign-results"][0])
    await page.keyboard.press(next)
    await expect(dialog).toHaveAccessibleName(copy.views["measure-library"][0])
    await page.keyboard.press(previous)
    await expect(dialog).toHaveAccessibleName(copy.views["campaign-results"][0])
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze()
    expect(violations.map((v) => v.id)).toEqual([])
    await dialog.getByRole("button", { name: copy.zoom }).click()
    const viewport = dialog.locator(".app-viewport")
    await expect(viewport).toBeFocused()
    expect(await viewport.evaluate((el) => el.scrollWidth > el.clientWidth)).toBeTruthy()
    await dialog.getByRole("button", { name: copy.fit }).click()
    await expect(viewport).toHaveAttribute("data-zoom", "false")
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
    await expect(opener).toBeFocused()
    await opener.press(previous)
    await expect(gallery.locator(".app-caption strong")).toHaveText(copy.views["why-this-result"][0])
  })

  test(
    lang + " opens each provider screen in its own language and reading direction",
    async ({ page }) => {
      await page.goto(url(lang, "providers"))
      const gallery = page.locator(".page-mast .app-screens")
      const phone = gallery.locator(".app-handset")
      await phone.press("Enter")
      const dialog = page.getByRole("dialog")
      const viewport = dialog.locator(".app-viewport")
      await expect(dialog).toHaveAccessibleName(copy.views["mobile-results"][0])
      await expect(viewport).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr")
      await page.keyboard.press(previous)
      await expect(dialog).toHaveAccessibleName(copy.views["patient-chart"][0])
      await page.keyboard.press("Escape")
      await expect(phone).toBeFocused()
      await gallery.locator(".app-open").click()
      for (const [i, name] of pageScreens.providers!.flatMap(frameScreens).entries()) {
        if (i) await page.keyboard.press(next)
        await expect(dialog).toHaveAccessibleName(copy.views[name][0])
        await expect(dialog.locator("img")).toHaveAttribute(
          "src",
          "/screens/" + name + "-" + lang + ".webp",
        )
      }
      await page.keyboard.press("Escape")
      await expect(gallery.locator(".app-caption strong")).toHaveText(copy.pairs.signIn)
    },
  )

  test(
    lang + " mobile clinic walkthrough opens offline and switches language",
    async ({ page, context }) => {
      await context.setOffline(true)
      await page.setViewportSize({ width: 390, height: 844 })
      const file = resolve("artifacts/Norwyn-Health-Nextjs-" + lang.toUpperCase() + ".html")
      await page.goto(pathToFileURL(file).href)
      await page.locator(".drawer").click()
      const tour = page.locator('a[href$="#clinic-and-patient"]')
      await page.locator(".subnav").filter({ has: tour }).locator("summary").click()
      await tour.click()
      const section = page.locator("#clinic-and-patient")
      const dialog = page.getByRole("dialog")
      for (const current of [lang, lang === "ar" ? "en" : "ar"] as const) {
        await expect(page.locator("html")).toHaveAttribute("lang", current)
        await expect(section).toBeInViewport()
        await section.locator(".app-handset").click()
        await expect(dialog.locator(".app-viewport")).toHaveAttribute("data-zoom", "false")
        for (const [i, screen] of (["mobile-results", "patient-chart"] as const).entries()) {
          if (i) await dialog.locator(".app-step button").first().click()
          const path = screenPath(screen, current)
          const matches = await dialog.locator("img").evaluate(async (img: HTMLImageElement, key) => {
            await img.decode()
            const { norwynAssets } = window as Window & { norwynAssets?: Record<string, string> }
            return img.src === norwynAssets?.[key]
          }, path)
          expect(matches).toBeTruthy()
        }
        await dialog.locator(".app-close").click()
        if (current === lang) await page.locator(".masthead .language").click()
      }
      await section.locator(".jump").click()
      await expect(page.locator(".page-mast .app-handset")).toBeVisible()
    },
  )

  test(
    lang + " phone walkthrough works offline with no external requests",
    async ({ page, context }) => {
      const requests: string[] = []
      page.on("request", (r) => {
        if (/^https?:/.test(r.url())) requests.push(r.url())
      })
      await context.setOffline(true)
      await page.setViewportSize({ width: 390, height: 844 })
      const file = resolve("artifacts/Norwyn-Health-Nextjs-" + lang.toUpperCase() + ".html")
      await page.goto(pathToFileURL(file).href)
      await page.locator(".drawer").click()
      const tour = page.locator('a[href$="#inside-norwynone"]')
      await page.locator(".subnav").filter({ has: tour }).locator("summary").click()
      await tour.click()
      await expect(page.locator("#inside-norwynone")).toBeInViewport()
      const gallery = page.locator("#inside-norwynone .app-screens")
      await gallery.locator(".app-open").click()
      const dialog = page.getByRole("dialog")
      await expect(dialog.locator(".app-viewport")).toHaveAttribute("data-zoom", "true")
      await dialog.getByRole("button", { name: copy.fit }).click()
      const image = dialog.locator("img")
      for (const [i, id] of pageScreens.home!.flatMap(frameScreens).entries()) {
        if (i) await dialog.getByRole("button", { name: copy.next }).click()
        await expect(dialog).toHaveAccessibleName(copy.views[id][0])
        await expect(image).toHaveAttribute("src", /^data:image\/webp;base64,/)
        expect(
          await image.evaluate(async (img: HTMLImageElement) => {
            await img.decode()
            return img.naturalWidth
          }),
        ).toBe(screenSizes[id][0])
      }
      await dialog.getByRole("button", { name: copy.close }).click()
      await expect(dialog).toHaveCount(0)
      await page.locator(".masthead .language").click()
      await expect(page.locator("html")).toHaveAttribute("lang", lang === "ar" ? "en" : "ar")
      await expect(page.locator("#inside-norwynone")).toBeInViewport()
      expect(requests).toEqual([])
    },
  )
}
