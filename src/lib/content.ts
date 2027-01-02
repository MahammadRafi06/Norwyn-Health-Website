import company from "@/content/company.json" with { type: "json" }
import en from "@/content/en.json" with { type: "json" }
import ar from "@/content/ar.json" with { type: "json" }
import { audiences, families, practices, reading, synonyms, banners, related } from "@/content/site"
import { url, type Page, type Language, type Route } from "./routing"

export type Copy = typeof en
export type UI = Copy["corp"]
export type Entry = {
  label: string
  desc: string
  lead: string
  points: string[][]
  take?: string
  product?: string
  delivery?: string
}
export type Product = Entry & {
  product: string
  headline: string
  priority: string
  featureTitle: string
  users: string
  source: string
  result: string
  highlights: string[]
  take: string
}
export type Audience = (typeof audiences)[number]
export type Category = "audiences" | "products" | "services" | "resources"
export type Practice = (typeof practices)[number]
export type Legal = keyof Copy["legal"]
export type Site = ReturnType<typeof getSite>
export type SiteProps = { site: Site }
// Keep all project and evaluation links useful until an inbox is configured.
function localizedCopy(copy: Copy): Copy {
  if (company.sales) return copy
  const { planner } = copy
  return {
    ...copy,
    demo: planner.demo,
    contact: { ...copy.contact, ...planner.contact },
    corp: { ...copy.corp, ...planner.corp },
    edition: { ...copy.edition, ...planner.edition },
  }
}
const locales: Record<Language, Copy> = { en: localizedCopy(en), ar: localizedCopy(ar) }
export const products: readonly Page[] = families.flatMap((f) => f.items)
export const services: readonly Page[] = practices.flatMap((p) => p.items)
export const resources: readonly Page[] = reading.flatMap((r) => r.items)
const categories = { audiences, products, services, resources } as const
export const sections = Object.keys(categories) as Category[]
export const legalPages = Object.keys(en.legal) as Legal[]
export function isAudience(id: Page): id is Audience {
  return audiences.some((item) => item === id)
}
export function getSite({ id, lang }: Route) {
  const c = locales[lang],
    u = c.corp,
    v = c.edition
  const section = sections.find((key) => categories[key].some((item) => item === id))
  const items: Partial<Record<Page, Entry>> = c.offering
  const legal: Partial<Record<Page, Copy["legal"][Legal]>> = c.legal
  const labels: Partial<Record<Page, string>> = {
    home: u.home,
    contact: v.contact,
    us: v.us,
    gulf: v.gulf,
    platform: v.platform,
    specifications: c.specs.link,
    updates: c.history,
    controls: u.security,
    products: u.products,
    services: u.services,
    audiences: u.audiences,
    resources: u.resources,
    clinical: u.clinical,
    qualityExample: u.qualityExample,
    planning: u.planning,
    error: c.errTitle,
    fallback: c.contact.offline,
  }
  const summaries: Partial<Record<Page, string>> = {
    home: c.description,
    contact: v.contactDesc,
    us: v.usDesc,
    gulf: v.gulfDesc,
    platform: v.platformDesc,
    clinical: u.clinicalDesc,
    qualityExample: u.qualityExampleDesc,
    controls: u.controlDesc,
    specifications: u.techDesc,
    updates: c.historyLead,
    planning: u.planningDesc,
    audiences: u.audienceIntro,
    products: u.productIntro,
    services: u.serviceIntro,
    resources: u.resourceIntro,
    error: c.errBody,
    fallback: c.contact.fallback,
  }
  const title = (key: Page) => items[key]?.label ?? legal[key]?.title ?? labels[key] ?? key
  const intro = (key: Page) => items[key]?.desc ?? legal[key]?.summary ?? summaries[key] ?? ""
  const fullName = (key: Page) =>
    items[key]?.product ? items[key]?.product + " · " + title(key) : title(key)
  const href = (key: Page, fragment?: string) => url(lang, key, fragment)
  const row = (key: Page) => ({
    key,
    title: title(key),
    desc: intro(key),
    product: items[key]?.product,
    href: href(key),
  })
  const documentTitle =
    (
      {
        home: c.title,
        specifications: c.specs.title,
        services: u.serviceHeading,
        products: u.suiteTitle,
      } as Partial<Record<Page, string>>
    )[id] ?? fullName(id)
  const description =
    (id === "specifications"
      ? c.specs.summary
      : id === "services"
        ? u.serviceLead
        : items[id]?.lead || intro(id)) || documentTitle
  const photo = (banners as Partial<Record<Page, string>>)[id]
  const more = (related as Partial<Record<Page, readonly Page[]>>)[id] ?? []
  return {
    id,
    lang,
    c,
    u,
    v,
    section,
    items,
    legal,
    title,
    intro,
    fullName,
    href,
    row,
    documentTitle,
    description,
    photo,
    more,
  }
}

export function searchIndex(lang: Language) {
  const { c, items, legal, fullName, href, intro } = getSite({ lang, id: "home" })
  const alias: Partial<Record<Page, string>> = synonyms
  const keys: Page[] = [
    ...sections,
    ...audiences,
    ...products,
    ...services,
    ...resources,
    "updates",
    "specifications",
    "planning",
    "controls",
    "company",
    "platform",
    "us",
    "gulf",
    "contact",
    ...legalPages,
  ]
  return keys.map((key) => {
    const item = items[key]
    const translations = Object.values(locales).map((dict) =>
      key in dict.offering
        ? dict.offering[key as keyof Copy["offering"]].label
        : dict.legal[key as Legal]?.title,
    )
    const details = [
      item?.lead,
      item?.points.flat().join(" "),
      item?.delivery,
      item?.take,
      key === "updates"
        ? c.edition.guides.map((g) => [g.title, items[g.product as Page]?.lead].join(" ")).join(" ")
        : "",
      legal[key]?.sections.map((s) => s.heading + " " + s.body).join(" "),
      key === "us" || key === "gulf" ? c.edition.regionData[key].flat().join(" ") : "",
      key === "specifications"
        ? c.specs.sections
            .map((section) => [section.title, section.intro, ...section.rows.flat()].join(" "))
            .join(" ")
        : "",
      key === "clinical" || key === "qualityExample"
        ? (key === "clinical" ? c.clinicalFeatures : c.qualityFeatures)
            .map(({ title, description }) => title + " " + description)
            .join(" ")
        : "",
      key === "planning" ? c.topics.map((topic) => topic.title + " " + topic.description).join(" ") : "",
    ]
    const product = item as Product | undefined
    return {
      title: fullName(key),
      summary: intro(key),
      href: href(key),
      alias: [...translations, alias[key], product?.headline].filter(Boolean).join(" "),
      text: [...details, product?.featureTitle, product?.priority].filter(Boolean).join(" "),
    }
  })
}
export type SearchRecord = ReturnType<typeof searchIndex>[number]
