import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Website } from "@/components/website"
import { getSite } from "@/lib/content"
import { routes, url, resolvePath } from "@/lib/routing"

type Props = { params: Promise<{ slug?: string[] }> }
export const dynamicParams = false
export function generateStaticParams() {
  return routes.map(({ lang, id }) => ({ slug: url(lang, id).split("/").filter(Boolean) }))
}
async function resolve(params: Props["params"]) {
  const { slug = [] } = await params
  return resolvePath("/" + slug.join("/")) ?? notFound()
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = getSite(await resolve(params))
  const { id, lang, documentTitle, description } = site
  const base = process.env.SITE_URL
  const index = Boolean(base) && id !== "error" && id !== "fallback"
  return {
    title: documentTitle + (id === "home" ? "" : " | Norwyn Health"),
    description,
    icons: { icon: "/mark.svg" },
    robots: { index, follow: index },
    ...(base && {
      metadataBase: new URL(base),
      alternates: {
        canonical: url(lang, id),
        languages: { en: url("en", id), ar: url("ar", id), "x-default": url("en", id) },
      },
    }),
  }
}
export default async function Page({ params }: Props) {
  const route = await resolve(params)
  return <Website {...route} />
}
