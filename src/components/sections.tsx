import type { ReactNode } from "react"
import type { SiteProps } from "@/lib/content"
import type { Page } from "@/lib/routing"
import { Icon } from "./icons"
import { translate, SuiteMark } from "./text"
import { PageLink, Jump } from "./links"
import { pageScreens } from "@/content/screens"
import { AppScreens } from "./app-screens"

export function PageScreens({ site }: SiteProps) {
  const screens = pageScreens[site.id]
  return screens ? (
    <AppScreens lang={site.lang} copy={site.c.screens} screens={screens} lazy={site.id === "home"} />
  ) : null
}

export function Mast({
  site,
  title,
  lead,
  variant = "",
  extra,
  children,
  signature,
}: SiteProps & {
  title?: string
  lead?: string
  variant?: string
  extra?: ReactNode
  children?: ReactNode
  signature?: string
}) {
  const t = translate(site.lang)
  return (
    <div className={"page-mast " + variant} data-photo={pageScreens[site.id] ? undefined : site.photo}>
      <div className="wrap">
        <nav className="crumbs" aria-label={site.u.navPath}>
          <PageLink site={site} to="home" />
          {site.section && (
            <>
              <Icon />
              <PageLink site={site} to={site.section} />
            </>
          )}
          {extra && (
            <>
              <Icon />
              {extra}
            </>
          )}
        </nav>
        {signature && (
          <div className="signature">
            <SuiteMark product={signature} />
          </div>
        )}
        <h1>{t(title ?? site.title(site.id))}</h1>
        <p>{t(lead ?? site.intro(site.id))}</p>
        {children}
        <PageScreens site={site} />
      </div>
    </div>
  )
}

export function ReadingList({
  site,
  keys = site.more,
  title,
  all,
}: SiteProps & { keys?: readonly Page[]; title?: string; all?: "services" | "resources" | "products" }) {
  const { lang, u, href, id } = site,
    t = translate(lang)
  return (
    <section className="from-library">
      <div className="wrap">
        <div className="section-name">
          <h2>{t(title ?? u.further)}</h2>
          {all && (
            <Jump
              site={site}
              to={all}
              label={all === "services" ? u.seeAll : all === "products" ? u.exploreAll : u.allResources}
            />
          )}
        </div>
        <div className={"reading-list" + (keys.length === 2 ? " pair-list" : "")}>
          {keys.slice(0, 3).map((key, i) => (
            <a key={key} href={href(key)} data-resource={key}>
              {id === "home" && <span className="insight-type">{t(u.insightTypes[i])}</span>}
              {site.items[key]?.product && <SuiteMark product={site.items[key]?.product} />}
              <h3>{t(site.title(key))}</h3>
              <p>{t(site.intro(key))}</p>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Rows } from "./rows"
