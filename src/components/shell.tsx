import Image from "next/image"
import { audiences, portfolio, practices, reading } from "@/content/site"
import { sections, legalPages, type SiteProps, type Category } from "@/lib/content"
import type { Page } from "@/lib/routing"
import { Icon } from "./icons"
import { PageLink, Jump, InquiryLink } from "./links"
import { LanguageLink, Navigation } from "./navigation"
import { translate, SuiteMark } from "./text"
function Brand({ site }: SiteProps) {
  return (
    <a className="brand" dir="ltr" lang="en" href={site.href("home")} aria-label={site.c.home}>
      <Image src="/mark.svg" alt="" width={44} height={44} unoptimized />
      <span>
        Norwyn Health<sup>™</sup>
      </span>
    </a>
  )
}
function PageList({ site, keys }: SiteProps & { keys: readonly Page[] }) {
  return (
    <ul>
      {keys.map((key) => (
        <li key={key}>
          <PageLink site={site} to={key} />
        </li>
      ))}
    </ul>
  )
}
const all = {
  audiences: "allPeople",
  products: "exploreAll",
  services: "seeAll",
  resources: "allResources",
} as const
function Flyout({ site, category }: SiteProps & { category: Category }) {
  const { lang, u, href, title, intro } = site,
    t = translate(lang)
  if (category === "services")
    return (
      <div className="flyout service-fly">
        <div className="wrap">
          <div className="service-fly-title">
            <strong>{t(u.serviceHeading)}</strong>
            <Jump site={site} to="services" label={u.seeAll} />
          </div>
          <div className="service-columns">
            {practices.map((p) => (
              <div key={p.id}>
                <Jump
                  site={site}
                  to="services"
                  fragment={p.id}
                  className="column-heading"
                  label={u[p.label]}
                />
                <PageList site={site} keys={p.items} />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  const suite = category === "products",
    columns = suite ? portfolio(lang) : reading
  return (
    <div className="flyout">
      <div className="wrap fly-body">
        <div className="fly-intro">
          <strong>{suite ? <SuiteMark /> : t(title(category))}</strong>
          <p>{t(intro(category))}</p>
          <Jump site={site} to={category} label={u[all[category]]} />
          {suite && (
            <>
              <Jump site={site} to="platform" label={site.v.viewPlatform} />
              <Jump site={site} to="home" fragment="inside-norwynone" label={site.c.screens.tour} />
              <Jump
                site={site}
                to="home"
                fragment="clinic-and-patient"
                label={site.c.screens.providerTour}
              />
            </>
          )}
          {category === "audiences" && (
            <div className="nh-markets">
              <PageLink site={site} to={lang === "ar" ? "gulf" : "us"} />
              <PageLink site={site} to={lang === "ar" ? "us" : "gulf"} />
            </div>
          )}
        </div>
        <div className={"fly-links" + (suite ? " product-menu" : "")}>
          {category === "audiences"
            ? audiences.map((key) => (
                <a className="fly-item" key={key} href={href(key)}>
                  <span>
                    {t(title(key))}
                    <Icon />
                  </span>
                  <small>{t(intro(key))}</small>
                </a>
              ))
            : columns.map((col) => (
                <div key={col.id}>
                  <p>{t(u[col.id])}</p>
                  <PageList site={site} keys={col.items} />
                </div>
              ))}
        </div>
      </div>
    </div>
  )
}

export function Header({ site }: SiteProps) {
  const { id, lang, c, u, section, title } = site,
    t = translate(lang)
  const topic =
    section === "services" || section === "products"
      ? id
      : id === "services"
        ? "services"
        : section === "audiences" || id === "products" || id === "platform"
          ? "demo"
          : "contact"
  const { searchLabel, search, close, searchInput, suggestions, results, noMatch, reset } = u
  return (
    <>
      <a className="skip" href="#main">
        {t(c.skip)}
      </a>
      <Navigation
        lang={lang}
        labels={{ searchLabel, search, close, searchInput, suggestions, results, noMatch, reset }}
        main={u.main}
        brand={<Brand site={site} />}
        language={<LanguageLink lang={lang} id={id} label={c.switchLang} />}
        call={<InquiryLink site={site} topic={topic} />}
        recovery={
          <>
            {(["services", "products", "resources"] as const).map((key) => (
              <Jump site={site} key={key} to={key} label={u[all[key]]} />
            ))}
          </>
        }
      >
        {sections.map((key) => (
          <details
            name="nav-menu"
            key={key}
            className={
              "subnav" +
              (section === key ||
              id === key ||
              (key === "products" && ["platform", "updates"].includes(id))
                ? " current"
                : "")
            }
          >
            <summary>
              {t(title(key))}
              <Icon name="chevron" />
            </summary>
            <Flyout site={site} category={key} />
          </details>
        ))}
        <details
          name="nav-menu"
          className={
            "subnav" +
            (["company", "us", "gulf", "contact", "controls", "planning", "specifications"].includes(id)
              ? " current"
              : "")
          }
        >
          <summary>
            {t(u.company)}
            <Icon name="chevron" />
          </summary>
          <div className="flyout">
            <div className="wrap fly-body">
              <div className="fly-intro">
                <strong>{t(site.v.companyTitle)}</strong>
                <p>{t(site.intro("company"))}</p>
                <Jump site={site} to="company" label={site.v.companyCTA} />
              </div>
              <div className="fly-links">
                <div>
                  <p>{t(u.company)}</p>
                  <PageList site={site} keys={["company", "controls", "contact"]} />
                </div>
                <div>
                  <p>{t(site.v.allRegions)}</p>
                  <PageList site={site} keys={lang === "ar" ? ["gulf", "us"] : ["us", "gulf"]} />
                </div>
                <div>
                  <p>{t(site.v.implementation)}</p>
                  <PageList site={site} keys={["platform", "updates", "specifications", "planning"]} />
                </div>
              </div>
            </div>
          </div>
        </details>
      </Navigation>
    </>
  )
}
export function Footer({ site }: SiteProps) {
  const { id, lang, c, u } = site,
    t = translate(lang)
  return (
    <footer className="corp-foot">
      <div className="wrap">
        <div className="foot-start">
          <div>
            <Brand site={site} />
          </div>
          <a className="go-top" href="#top">
            {t(c.footer.back)}
            <Icon name="up" />
          </a>
        </div>
        <nav className="foot-map" aria-label={u.footer}>
          {sections.map((key) => (
            <div key={key}>
              <PageLink site={site} to={key} className="foot-title" />
              {key === "services" ? (
                <ul>
                  {practices.map((p) => (
                    <li key={p.id}>
                      <PageLink site={site} to="services" fragment={p.id} label={u[p.label]} />
                    </li>
                  ))}
                  <li>
                    <PageLink site={site} to="services" label={u.seeAll} />
                  </li>
                </ul>
              ) : key === "products" ? (
                <ul>
                  <li>
                    <PageLink site={site} to="platform" />
                  </li>
                  <li>
                    <PageLink site={site} to="updates" />
                  </li>
                  {portfolio(lang).map((f) => (
                    <li key={f.id}>
                      <PageLink site={site} to="products" fragment={"area-" + f.id} label={u[f.id]} />
                    </li>
                  ))}
                </ul>
              ) : (
                <PageList
                  site={site}
                  keys={key === "audiences" ? audiences : reading.flatMap((g) => [...g.items])}
                />
              )}
            </div>
          ))}
          <div>
            <PageLink site={site} to="company" label={u.company} className="foot-title" />
            <ul>
              {(
                ["company", "us", "gulf", "controls", "planning", "specifications", "contact"] as const
              ).map((key) => (
                <li key={key}>
                  <PageLink site={site} to={key} />
                </li>
              ))}
              <li>
                <PageLink site={site} to="contact" fragment="request-a-demo" label={c.demo} />
              </li>
              <li>
                <PageLink
                  site={site}
                  to="contact"
                  fragment="interest-services"
                  label={u.serviceAction}
                />
              </li>
              <li>
                <LanguageLink id={id} lang={lang} label={c.switchLang} />
              </li>
            </ul>
          </div>
        </nav>
        <div className="foot-end">
          <p>© 2026 {t("Norwyn Health")}</p>
          <nav aria-label={c.legalNav}>
            <PageList site={site} keys={legalPages} />
          </nav>
        </div>
        <div className="fine">
          <p>{t(u.standards)}</p>
          <p>{t(c.footer.availability)}</p>
        </div>
      </div>
    </footer>
  )
}
