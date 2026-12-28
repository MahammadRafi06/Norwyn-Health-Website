import type { MetadataRoute } from "next"
import { routes, url } from "@/lib/routing"
export const dynamic = "force-static"
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL
  if (!base) return []
  const absolute = (path: string) => new URL(path, base).href
  return routes
    .filter((r) => r.id !== "error" && r.id !== "fallback")
    .map(({ lang, id }) => ({
      url: absolute(url(lang, id)),
      alternates: {
        languages: {
          en: absolute(url("en", id)),
          ar: absolute(url("ar", id)),
          "x-default": absolute(url("en", id)),
        },
      },
    }))
}
