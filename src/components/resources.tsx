import Image from "next/image"
import { times } from "@/content/site"
import type { Copy, SiteProps } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { translate } from "./text"
import { InquiryLink, PageLink } from "./links"
import { Mast, ReadingList } from "./sections"

function Lines({ body, lang }: { body: string; lang: Language }) {
  return body.split("\n").map((text, i) => <p key={i}>{translate(lang)(text)}</p>)
}
function Time({ value, lang }: { value: string; lang: Language }) {
  const [hours, minutes] = value.split(":")
  const morning = Number(hours) < 12
  const period = lang === "ar" ? (morning ? "ص" : "م") : morning ? "AM" : "PM"
  return (
    <time dir="ltr" dateTime={value}>
      {Number(hours) % 12 || 12}:{minutes}&nbsp;{period}
    </time>
  )
}
type Scene = keyof Copy["media"]
function Figure({ site, scene }: SiteProps & { scene: Scene }) {
  const { c, lang } = site,
    t = translate(lang),
    note = c.media[scene]
  const image = (
    <picture>
      <Image
        src={note.image}
        width={760}
        height={504}
        alt={note.photoAlt}
        loading={scene === "P01" ? "eager" : "lazy"}
      />
    </picture>
  )
  return (
    <figure className={("product" in note ? "screen " : "scene ") + scene + " has-image editorial"}>
      {"product" in note ? (
        <div className="sheet">
          <div className="workflow-art">{image}</div>
          <div className="sheet-ref">{t(note.product)}</div>
          <div className="sheet-body">
            <div className="sheet-topic">{t(note.moment)}</div>
            <p>{t(note.detail)}</p>
          </div>
          {scene === "S6" && (
            <div className="terms">
              <p>{t(c.qualityEvidence)}</p>
              <dl>
                {c.qualityRows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{t(label)}</dt>
                    <dd>{t(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      ) : (
        <div className="visual">{image}</div>
      )}
      <figcaption>
        <Time value={note.time} lang={lang} /> {t(note.caption)}
        {"second" in note && (
          <>
            {" "}
            <Time value={times.visit} lang={lang} /> {t(note.second)}
          </>
        )}
      </figcaption>
    </figure>
  )
}
const chapters = ["reception", "visit", "dispense", "patient", "quality"] as const
const sequence: ("copy" | Scene)[][] = [
  ["copy", "S1"],
  ["P02", "copy", "S2"],
  ["copy", "S3", "P03", "S4"],
  ["P04", "copy", "S5"],
  ["P05", "copy", "S6"],
]
function Chapter({ site, index }: SiteProps & { index: number }) {
  const { lang, c } = site,
    t = translate(lang),
    id = chapters[index],
    entry = c.chapters[index]
  return (
    <article id={id} className={"moment " + id} data-chapter={id} aria-labelledby={id + "-title"}>
      {sequence[index].map((item) =>
        item === "copy" ? (
          <div className="story-copy" key={item}>
            <div className="story-title">
              <p className="dateline">
                <Time value={times[id]} lang={lang} />{" "}
                <span>
                  {index === 4 && t(c.morning + " · ")}
                  {t(entry.place)}
                </span>
              </p>
              <h3 id={id + "-title"}>{t(entry.heading)}</h3>
            </div>
            <div className="prose">
              <Lines body={entry.body} lang={lang} />
            </div>
          </div>
        ) : (
          <Figure site={site} key={item} scene={item} />
        ),
      )}
    </article>
  )
}
export function ClinicalStory({ site }: SiteProps) {
  const { lang, c, u } = site,
    t = translate(lang),
    day = chapters.slice(0, 4)
  return (
    <>
      <div className="hero resource-cover">
        <div className="cover-copy">
          <PageLink site={site} to="resources" className="jump" />
          <h1>{t(u.clinical)}</h1>
          <p>{t(u.clinicalDesc)}</p>
          <div className="cover-actions">
            <InquiryLink site={site} topic="ehr" />
          </div>
        </div>
        <Figure site={site} scene="P01" />
      </div>
      <section className="day" id="clinical-care" aria-labelledby="day-name">
        <div className="wrap">
          <div className="intro">
            <h2 id="day-name">{t(c.day)}</h2>
            <p>{t(c.lead)}</p>
          </div>
          <div className="reader">
            <nav className="moments" aria-label={u.index}>
              {day.map((id, i) => (
                <a key={id} href={"#" + id}>
                  <Time lang={lang} value={times[id]} /> <span>{t(c.chapters[i].head)}</span>
                </a>
              ))}
            </nav>
            <div className="stories">
              {day.map((id, i) => (
                <Chapter key={id} site={site} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export function QualityExample({ site }: SiteProps) {
  const { lang, c } = site,
    t = translate(lang)
  return (
    <>
      <Mast site={site} />
      <section className="population" id="population-health" aria-labelledby="population-name">
        <div className="wrap">
          <div className="intro">
            <h2 id="population-name">{t(c.qualityTitle)}</h2>
            <p>{t(c.qualityIntro)}</p>
          </div>
          <Chapter site={site} index={4} />
        </div>
      </section>
      <ReadingList site={site} keys={["measure", "programme", "rateGuide"]} />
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
export function Questions({ site }: SiteProps) {
  const { lang, c } = site,
    t = translate(lang)
  const groups = [
    { id: "deployment", start: 0, end: 3 },
    { id: "interfaces", start: 3, end: 6 },
    { id: "operations", start: 6, end: c.faq.length },
  ]
  return (
    <>
      <Mast site={site} />
      <section className="questions wrap" id="implementation" aria-labelledby="questions-name">
        <h2 id="questions-name">{t(c.questions)}</h2>
        {groups.map(({ id, start, end }, i) => (
          <section key={id} className="topic" id={id} aria-labelledby={id + "-heading"}>
            <h3 id={id + "-heading"}>{t(c.questionGroups[i])}</h3>
            <div>
              {c.faq.slice(start, end).map((item) => (
                <div className="qa" key={item.q}>
                  <h4>{t(item.q)}</h4>
                  <Lines body={item.answer} lang={lang} />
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
            {s.sections.map(({ title }, i) => (
              <li key={title}>
                <a href={"#topic-" + (i + 1)}>{t(title)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="spec-sections">
          {s.sections.map(({ title, rows }, i) => (
            <section key={title} id={"topic-" + (i + 1)}>
              <h2>{t(title)}</h2>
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
export function Updates({ site }: SiteProps) {
  const { lang, c } = site,
    t = translate(lang)
  return (
    <article className="history wrap" id="product-updates">
      <div className="log-heading">
        <h1>{t(c.history)}</h1>
        <span>{c.updates[0].date.slice(0, 4)}</span>
      </div>
      <p className="resource-deck">{t(c.historyLead)}</p>
      <div className="ledger">
        {c.updates.map(({ date, label, items }) => (
          <div className="log-date" key={date}>
            <time dateTime={date}>{label}</time>
            <div>
              {items.map(([text, name]) => (
                <div className="item" key={text}>
                  <p>{t(text)}</p>
                  <span>{t(name)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <PageLink site={site} to="home" className="back" label={c.back} />
    </article>
  )
}
export function DocumentPage({ site }: SiteProps) {
  const { lang, c, u, id } = site,
    t = translate(lang),
    doc = site.legal[id]
  return (
    <article className="utility wrap">
      <h1>{t(site.documentTitle)}</h1>
      <div className="document" data-draft={doc ? "true" : undefined}>
        <div className="document-date">{doc ? t(u.legalGroup) : null}</div>
        <div>
          {doc ? (
            <>
              {doc.summary && <Lines body={doc.summary} lang={lang} />}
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
