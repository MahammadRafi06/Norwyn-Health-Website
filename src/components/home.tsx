import { portfolio, practices, audiences } from "@/content/site"
import type { SiteProps } from "@/lib/content"
import { translate } from "./text"
import { Icon, Pictogram } from "./icons"
import { Jump, PageLink, InquiryLink } from "./links"
import { ProductSpotlight } from "./illustrations"
import { AppScreens } from "./app-screens"
import { Mast, PageScreens, ReadingList } from "./sections"
import { Contact } from "./contact"

export function Inquiries({ site }: SiteProps) {
  const { lang, u, c } = site,
    f = c.contact
  const groups = portfolio(lang).map((g) => ({
    label: u[g.id],
    options: g.items.map((id) => {
      const name = c.offering[id].product
      return {
        id,
        label: lang === "ar" ? site.title(id) + " · \u2066" + name + "\u2069" : name,
        features: c.offering[id].highlights,
      }
    }),
  }))
  return (
    <>
      <Mast
        site={site}
        title={site.v.contactTitle}
        lead={site.v.contactIntro}
        variant="nh-contact-head"
      />
      <Contact
        lang={lang}
        form={f}
        labels={{ mode: u.serviceMode, topic: u.selectTopic }}
        modes={{
          contact: {
            title: u.contact,
            intro: u.contactLead,
            send: u.contactButton,
            tab: u.contactTab,
            general: u.contactGeneral,
            groups: [],
          },
          product: {
            title: f.title,
            intro: f.intro,
            send: f.send,
            tab: u.productChoice,
            general: u.general,
            groups,
          },
          service: {
            title: u.serviceContact,
            intro: u.serviceAsk,
            send: u.serviceRequest,
            tab: u.serviceChoice,
            general: u.serviceGeneral,
            groups: practices.map((p) => ({
              label: u[p.label],
              options: p.items.map((id) => ({
                id,
                label: site.title(id),
                features: c.offering[id].points.map(([name]) => name),
              })),
            })),
          },
        }}
      />
      <ReadingList site={site} title={site.v.special} keys={["privacy", "accessibility", "security"]} />
    </>
  )
}
export function RegionLinks({ site, compact = false }: SiteProps & { compact?: boolean }) {
  const { lang, v } = site,
    t = translate(lang)
  const keys = lang === "ar" ? (["gulf", "us"] as const) : (["us", "gulf"] as const)
  if (compact)
    return (
      <div className="nh-markets">
        <Icon name="globe" />
        {keys.map((id) => (
          <PageLink key={id} site={site} to={id} />
        ))}
      </div>
    )
  return (
    <section className="nh-regions">
      <div className="wrap nh-regions-inner">
        <div>
          <h2>{t(v.regions)}</h2>
          <p>{t(v.regionLead)}</p>
        </div>
        {keys.map((key) => (
          <a href={site.href(key)} key={key}>
            <h3>
              {t(site.title(key))}
              <Icon name="out" />
            </h3>
            <p>{t(site.intro(key))}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
function Families({ site }: SiteProps) {
  const { v, u, lang } = site,
    t = translate(lang)
  return (
    <section className="wrap nh-families">
      <div className="nh-section">
        <div>
          <h2>{t(u.productHeading)}</h2>
          <p>{t(u.productShort)}</p>
        </div>
        <Jump site={site} to="products" label={u.exploreAll} />
      </div>
      <div className="nh-groups">
        {portfolio(lang).map((group) => (
          <article key={group.id}>
            <a href={site.href("products", "area-" + group.id)}>
              <div className="nh-emblem">
                <Pictogram
                  name={
                    ["measure", "population", "enterprise", "contracts", "validation", "ehr"][
                      group.index
                    ]
                  }
                />
                <Icon name="out" />
              </div>
              <h3>{t(u[group.id])}</h3>
              <p>{t(v.familyNotes[group.index])}</p>
            </a>
          </article>
        ))}
      </div>
      <section className="nh-tour" id="inside-norwynone" aria-labelledby="tour-title" tabIndex={-1}>
        <div>
          <span className="nh-label">{t(site.c.screens.intro)}</span>
          <h3 id="tour-title">{t(site.c.screens.title)}</h3>
          <p>{t(site.c.screens.lead)}</p>
          <Jump site={site} to="platform" label={v.viewPlatform} />
        </div>
        <PageScreens site={site} />
      </section>
      <section
        className="nh-tour provider-tour"
        id="clinic-and-patient"
        aria-labelledby="provider-tour-title"
        tabIndex={-1}
      >
        <div>
          <span className="nh-label">{t(site.c.screens.providerLabel)}</span>
          <h3 id="provider-tour-title">{t(site.c.screens.providerTitle)}</h3>
          <p>{t(site.c.screens.providerLead)}</p>
          <Jump site={site} to="providers" label={site.c.screens.providerLink} />
        </div>
        <AppScreens lang={lang} copy={site.c.screens} screens={["resultReview"]} lazy />
      </section>
    </section>
  )
}
export function Close({ site }: SiteProps) {
  const { v, lang } = site,
    t = translate(lang)
  return (
    <section className="nh-close">
      <div className="wrap">
        <div>
          <h2>{t(v.cta)}</h2>
          <p>{t(v.ctaText)}</p>
        </div>
        <InquiryLink site={site} />
      </div>
    </section>
  )
}
export function Home({ site }: SiteProps) {
  const { lang, u, v, href, title, intro } = site,
    t = translate(lang)
  return (
    <>
      <section className="nh-hero">
        <div aria-hidden="true" className="nh-drawing" />
        <div className="wrap">
          <div className="nh-copy">
            <RegionLinks site={site} compact />
            <h1 className="nh-display">
              {t(v.heroA)} <span>{t(v.heroB)}</span>
            </h1>
            <p>
              {v.heroText.split(/(\S+-\S+)/g).map((part, index) =>
                index % 2 ? (
                  <span key={index} style={{ whiteSpace: "nowrap" }}>
                    {t(part)}
                  </span>
                ) : (
                  t(part)
                ),
              )}
            </p>
            <div className="feature-links nh-actions">
              <PageLink site={site} to="products" className="button primary" label={v.products} arrow />
              <PageLink
                site={site}
                to="services"
                label={v.services}
                className="button nh-outline"
                arrow
              />
            </div>
          </div>
        </div>
      </section>
      <section className="audience-band">
        <div className="wrap audience-links">
          <h2>{t(u.audiences)}</h2>
          {audiences.map((key) => (
            <a href={href(key)} key={key}>
              <Pictogram name={key} />
              <div>
                <h3>{t(title(key))}</h3>
                <p>{t(intro(key))}</p>
              </div>
              <Icon name="out" />
            </a>
          ))}
        </div>
      </section>
      <Families site={site} />
      <ProductSpotlight lang={lang} copy={v} screens={site.c.screens} quality={lang === "ar"} />
      <section className="wrap nh-practices">
        <div>
          <div className="nh-label">{t(v.engage)}</div>
          <h2>{t(v.servicesTitle)}</h2>
          <p>{t(u.serviceIntro)}</p>
          <div className="inline-links">
            <Jump site={site} to="specifications" fragment="fhir-integration" label={v.standardsLink} />
            <Jump site={site} to="services" label={u.seeAll} />
          </div>
        </div>
        <div>
          {practices.map((p) => (
            <a href={href("services", p.id)} key={p.id}>
              <h3>
                {t(u[p.label])}
                <Icon />
              </h3>
              <p>{t(u[p.intro])}</p>
            </a>
          ))}
        </div>
      </section>
      <RegionLinks site={site} />
      <ReadingList
        site={site}
        title={u.insightHeading}
        keys={["qualityExample", "settlementGuide", "modernizationGuide"]}
        all="resources"
      />
      <Close site={site} />
    </>
  )
}
