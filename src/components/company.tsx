import type { SiteProps } from "@/lib/content"
import { translate } from "./text"
import { Close, Families, RegionLinks } from "./home"
import { Mast, ReadingList } from "./sections"
import { Jump, PageLink } from "./links"
import { Icon } from "./icons"

export function Company({ site }: SiteProps) {
  const { v, c, lang } = site,
    t = translate(lang)
  return (
    <>
      <Mast site={site} variant="company-head" title={v.companyTitle} lead={v.aboutLead}>
        <Jump site={site} to="contact" />
      </Mast>
      <div className="wrap nh-practices">
        <div>
          <div className="nh-label">{t(v.approach)}</div>
          <h2>{t(v.howWork)}</h2>
          <p>{t(c.offering.company.take)}</p>
        </div>
        <div>
          {c.offering.company.points.map(([name, body], i) => (
            <a
              key={name}
              href={site.href(
                i === 0 ? "platform" : "services",
                [undefined, "advisory", "engineering"][i],
              )}
            >
              <h3>
                {t(name)}
                <Icon />
              </h3>
              <p>{t(body)}</p>
            </a>
          ))}
        </div>
      </div>
      <RegionLinks site={site} />
      <ReadingList
        site={site}
        title={v.implementation}
        keys={["controls", "specifications", "planning"]}
      />
      <Close site={site} />
    </>
  )
}
export function Region({ site }: SiteProps) {
  const { v, id, lang } = site,
    t = translate(lang),
    us = id === "us",
    targets = us
      ? (["measure", "riskAdjustment", "integration"] as const)
      : (["authorisation", "programme", "exchange"] as const)
  return (
    <>
      <Mast site={site} title={us ? v.usTitle : v.gulfTitle} lead={us ? v.usDesc : v.gulfDesc}>
        <Jump site={site} to="contact" />
      </Mast>
      <div className="wrap nh-practices">
        <div>
          <div className="nh-label">{t(v.regionScope)}</div>
          <h2>{t(us ? v.marketUS : v.marketGulf)}</h2>
          <p>{t(v.regionalDisclaimer)}</p>
        </div>
        <div>
          {v.regionData[us ? "us" : "gulf"].map(([title, body], i) => (
            <section key={title}>
              <h3>{t(title)}</h3>
              <p>{t(body)}</p>
              <Jump site={site} to={targets[i]} />
            </section>
          ))}
        </div>
      </div>
      <ReadingList site={site} title={v.role} keys={["payers", "providers", "agencies"]} />
      <Close site={site} />
    </>
  )
}
export function Platform({ site }: SiteProps) {
  const { v, lang } = site,
    t = translate(lang)
  return (
    <>
      <Mast site={site} title={v.platformTitle} lead={v.platformLead}>
        <Jump site={site} to="products" label={v.products} />
      </Mast>
      <section className="wrap nh-architecture">
        <div className="nh-label">{t(v.blueprint)}</div>
        <h2>{t(v.flow)}</h2>
        <p>{t(v.flowLead)}</p>
        <ol>
          {v.flowSteps.map(([name, text], i) => (
            <li key={name}>
              <span dir="ltr">0{i + 1}</span>
              <h3>{t(name)}</h3>
              <p>{t(text)}</p>
              <Jump
                site={site}
                to={(["intake", "validation", "measure", "qualityExample"] as const)[i]}
              />
            </li>
          ))}
        </ol>
      </section>
      <Families site={site} full />
      <ReadingList
        site={site}
        title={v.implementation}
        keys={["specifications", "planning", "controls"]}
      />
      <Close site={site} />
    </>
  )
}
export function Guides({ site }: SiteProps) {
  const { v } = site
  return (
    <>
      <Mast site={site}>
        <PageLink site={site} to="platform" label={v.viewPlatform} className="jump" arrow />
      </Mast>
      <Families site={site} full />
      <ReadingList
        site={site}
        title={v.business}
        keys={["settlementGuide", "modernizationGuide", "qualityExample"]}
        all="resources"
      />
      <Close site={site} />
    </>
  )
}
