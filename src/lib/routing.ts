import { paths } from "@/content/site"
export const languages = ["en", "ar"] as const
export type Language = (typeof languages)[number]
export type Page = keyof typeof paths
export type Route = { lang: Language; id: Page }
export function url(lang: Language, id: Page, fragment?: string) {
  return (lang === "ar" ? "/ar" : "") + paths[id] + (fragment ? "#" + fragment : "")
}
export const pageIds = Object.keys(paths) as Page[]
export const routes = languages.flatMap((lang) => pageIds.map((id) => ({ lang, id })))
const byPath = new Map(routes.map((route) => [url(route.lang, route.id), route]))
export function resolvePath(path: string) {
  return byPath.get(path.endsWith("/") ? path : path + "/")
}
