import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { languages, url } from "@/lib/routing"
for (const lang of languages) {
  for (const id of [
    "home",
    "products",
    "riskAdjustment",
    "contracts",
    "providers",
    "ehr",
    "patient",
    "diagnostics",
    "services",
    "contact",
    "gulf",
    "platform",
    "settlementGuide",
    "updates",
    "clinical",
    "qualityExample",
    "controls",
    "planning",
  ] as const) {
    test(lang + " " + id + " accessibility", async ({ page }) => {
      await page.goto(url(lang, id))
      await page.evaluate(() => document.fonts.ready)
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
      expect
        .soft(
          violations.map((v) => ({ rule: v.id, selectors: v.nodes.map((n) => n.target).slice(0, 4) })),
          id,
        )
        .toEqual([])
    })
  }
}
