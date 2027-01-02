import company from "@/content/company.json" with { type: "json" }
import type { SiteProps } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { translate } from "./text"
import { Jump, PageLink } from "./links"
import { Mast, ReadingList } from "./sections"

function Lines({ body, lang }: { body: string; lang: Language }) {
  return body.split("\n").map((text, i) => <p key={i}>{translate(lang)(text)}</p>)
}
export function SolutionBrief({ site }: SiteProps) {
  const { c, lang, id } = site,
    t = translate(lang)
  const clinical = id === "clinical"
  const sections = clinical ? c.clinicalFeatures : c.qualityFeatures
  return (
    <>
      <Mast site={site}>
        <Jump site={site} to={clinical ? "ehr" : "measure"} />
      </Mast>
      <section className="wrap detail" id={clinical ? "clinical-care" : "population-health"}>
        <div className="detail-rail">
          <h2>{t(site.u.functions)}</h2>
          <Jump site={site} to={clinical ? "patient" : "population"} />
        </div>
        <div className="detail-copy">
          {sections.map(({ anchor, title, description }) => (
            <section key={anchor} id={anchor} tabIndex={-1}>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </section>
          ))}
        </div>
      </section>
      <ReadingList
        site={site}
        keys={clinical ? ["ehr", "patient", "diagnostics"] : ["measure", "programme", "rateGuide"]}
      />
    </>
  )
}
export function Security({ site }: SiteProps) {
  const { lang, c } = site,
    t = translate(lang)
  return (
    <>
      <Mast site={site} />
      <section className="platform" id="data-security" aria-labelledby="platform-name">
        <div className="wrap halves">
          <div className="platform-lead">
            <h2 id="platform-name">{t(c.built)}</h2>
            <p>{t(c.techLead)}</p>
            <PageLink site={site} to="specifications" />
          </div>
          <div className="essays">
            {c.essays.map((e) => (
              <div className="essay" key={e.heading}>
                <h3>{t(e.heading)}</h3>
                <Lines body={e.body} lang={lang} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
export function Implementation({ site }: SiteProps) {
  const { lang, c } = site,
    t = translate(lang)
  const groups = [
    { id: "deployment", start: 0, end: 3 },
    { id: "interfaces", start: 3, end: 6 },
    { id: "operations", start: 6, end: c.topics.length },
  ]
  return (
    <>
      <Mast site={site} />
      <section className="questions wrap" id="implementation" aria-labelledby="questions-name">
        <h2 id="questions-name">{t(c.implementationTitle)}</h2>
        {groups.map(({ id, start, end }, i) => (
          <section key={id} className="topic" id={id} aria-labelledby={id + "-heading"}>
            <h3 id={id + "-heading"}>{t(c.topicGroups[i])}</h3>
            <div>
              {c.topics.slice(start, end).map((item) => (
                <div className="qa" key={item.title}>
                  <h4>{t(item.title)}</h4>
                  <Lines body={item.description} lang={lang} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </section>
    </>
  )
}
export function Specifications({ site }: SiteProps) {
  const { lang, c } = site,
    s = c.specs,
    t = translate(lang)
  return (
    <article className="specifications wrap">
      <header>
        <h1>{t(s.title)}</h1>
        <p className="resource-deck">{t(s.intro)}</p>
      </header>
      <div className="spec-content">
        <nav aria-label={s.toc}>
          <ul>
            {s.sections.map(({ title, anchor }, i) => (
              <li key={title}>
                <a href={"#" + (anchor ?? "topic-" + (i + 1))}>{t(title)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="spec-sections">
          {s.sections.map(({ title, rows, anchor, intro }, i) => (
            <section key={title} id={anchor ?? "topic-" + (i + 1)} tabIndex={-1}>
              <h2>{t(title)}</h2>
              {intro && <p className="resource-deck">{t(intro)}</p>}
              <dl>
                {rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{t(label)}</dt>
                    <dd>{t(value)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          <p className="interface-note">{t(s.note)}</p>
          <PageLink site={site} to="controls" className="back" label={c.built} />
        </div>
      </div>
    </article>
  )
}
export function DocumentPage({ site }: SiteProps) {
  const { lang, c, u, id } = site,
    t = translate(lang),
    doc = site.legal[id],
    recipient = id === "privacy" || id === "accessibility" || id === "security" ? company[id] : "",
    subject = site.v.legalSubjects[["privacy", "accessibility", "security"].indexOf(id)]
  return (
    <article className="utility wrap">
      <h1>{t(site.documentTitle)}</h1>
      <div className="document">
        <div className="document-date">{doc ? t(u.legalGroup) : null}</div>
        <div>
          {doc ? (
            <>
              {doc.summary && <Lines body={doc.summary} lang={lang} />}
              {recipient && (
                <p className="nh-recipient">
                  <a href={"mailto:" + recipient + "?subject=" + encodeURIComponent(subject)}>
                    <bdi dir="ltr">{recipient}</bdi>
                  </a>
                </p>
              )}
              {doc.sections.map(({ heading, body }) => (
                <section key={heading}>
                  <h2>{t(heading)}</h2>
                  <Lines lang={lang} body={body} />
                </section>
              ))}
            </>
          ) : (
            <p>{t(site.description)}</p>
          )}
          {id === "fallback" && (
            <p>
              <PageLink site={site} to="contact" />
            </p>
          )}
          {id === "error" && (
            <ul>
              <li>
                <PageLink site={site} to="services" label={u.seeAll} />
              </li>
              <li>
                <PageLink site={site} to="products" label={u.exploreAll} />
              </li>
              <li>
                <PageLink site={site} to="resources" label={u.allResources} />
              </li>
            </ul>
          )}
          <PageLink site={site} to="home" label={c.back} className="back" />
        </div>
      </div>
    </article>
  )
}
