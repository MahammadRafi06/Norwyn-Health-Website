import { audiences, families, markets, practices, reading } from "@/content/site"
import { isAudience, type SiteProps, type Practice, type Product } from "@/lib/content"
import { Mast, Rows, ReadingList } from "./sections"
import { Jump, PageLink, InquiryLink } from "./links"
import { Icon } from "./icons"
import { translate } from "./text"
import { Report, CaseStudies } from "./features"
import { Catalogue } from "./catalogue"

export function Directory({ site }: SiteProps) {
  const { lang, id, u, row } = site,
    t = translate(lang)
  const { filter, all, familyFilter, allAreas, countLabel, clearFilter } = u
  return (
    <>
      <Mast site={site} title={id === "products" ? u.suiteTitle : undefined} />
      <div className="wrap listing">
        {id === "products" ? (
          <>
            <Catalogue
              lang={lang}
              labels={{ filter, all, familyFilter, allAreas, countLabel, clearFilter }}
              groups={families.map((f) => ({ id: f.id, label: u[f.id], rows: f.items.map(row) }))}
              markets={audiences.map((id) => ({ id, label: site.title(id) }))}
            />
            <section className="print-services">
              <h2>{t(u.serviceHeading)}</h2>
              <p>{t(u.serviceIntro)}</p>
            </section>
          </>
        ) : id === "resources" ? (
          reading.map((g) => (
            <section className="list-group" id={"area-" + g.id} key={g.id} tabIndex={-1}>
              <h2>{t(u[g.id])}</h2>
              <Rows lang={lang} rows={g.items.map(row)} />
            </section>
          ))
        ) : (
          <Rows lang={lang} rows={audiences.map(row)} />
        )}
      </div>
    </>
  )
}

export function ProductPage({ site }: SiteProps) {
  const { id, lang, c, u } = site,
    t = translate(lang)
  const item = site.items[id] as Product
  return (
    <article className="solution">
      <Mast
        site={site}
        variant="product-mast"
        title={item.headline}
        lead={item.lead}
        signature={item.product}
      >
        <div className="solution-cta">
          <InquiryLink site={site} topic={id} />
        </div>
      </Mast>
      <section className="benefits wrap" aria-labelledby="benefit-title">
        <div className="feature-label">{t(u.functions)}</div>
        <h2 id="benefit-title">{t(item.priority)}</h2>
        <div className="capabilities">
          {item.points.map(([heading, text], i) => (
            <section key={heading} id={"part-" + (i + 1)}>
              <h3>{t(heading)}</h3>
              <p>{t(text)}</p>
            </section>
          ))}
        </div>
        {id === "population" && <p className="intended">{t(c.intended)}</p>}
      </section>
      <section className="application">
        <div className="wrap">
          <div>
            <div className="feature-label">{t(u.buyerCase)}</div>
            <h2>{t(item.caseTitle)}</h2>
          </div>
          <div>
            <p>{t(item.take)}</p>
            <InquiryLink site={site} topic={id} inline />
          </div>
        </div>
      </section>
      {(id === "measure" || id === "population") && <Report lang={lang} x={u.measureDemo} standalone />}
      <ReadingList site={site} all="products" />
    </article>
  )
}

function PracticeBand({
  site,
  practice: p,
  buyer,
}: SiteProps & { practice: Practice; buyer?: boolean }) {
  const { lang, u, href } = site,
    t = translate(lang)
  return (
    <section className="practice-band" id={p.id} tabIndex={-1}>
      <div className="wrap practice-layout">
        <div className="practice-title">
          <h2>{t(buyer ? (site.id === "payers" ? u.serviceForPlan : u.serviceForCare) : u[p.label])}</h2>
          <p>{t(u[p.intro])}</p>
          {buyer && <Jump site={site} to="services" label={u.seeAll} />}
        </div>
        <div className="service-list">
          {p.items.map((key) => (
            <a key={key} data-service={key} href={href(key)}>
              <h3>
                {t(site.title(key))}
                <Icon />
              </h3>
              <p>{t(site.intro(key))}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Services({ site }: SiteProps) {
  const { lang, u, href } = site,
    t = translate(lang)
  return (
    <>
      <Mast site={site} title={u.serviceHeading} lead={u.serviceLead} variant="service-mast" />
      <nav className="service-tabs" aria-label={u.serviceNav}>
        <div className="wrap">
          {practices.map((p) => (
            <a key={p.id} className="area-link" href={href("services", p.id)}>
              {t(u[p.short])}
              <Icon name="chevron" />
            </a>
          ))}
        </div>
      </nav>
      <div className="service-catalogue">
        {practices.map((p) => (
          <PracticeBand key={p.id} site={site} practice={p} />
        ))}
      </div>
      <section className="services-home wrap">
        <div className="service-pane">
          <h2>{t(u.exampleTitle)}</h2>
          <p>{t(u.exampleIntro)}</p>
          <div className="service-links">
            {(["programme", "coordination", "integration", "value"] as const).map((id) => (
              <Jump key={id} site={site} to={id} className="line-link" />
            ))}
          </div>
        </div>
        <CaseStudies
          lang={lang}
          items={u.sampleCase}
          title={u.fieldExamples}
          audience={u.exampleAudience}
        />
      </section>
      <section className="scope-enquiry">
        <div className="wrap">
          <div>
            <h2>{t(u.servicePrompt)}</h2>
            <p>{t(u.servicePromptText)}</p>
          </div>
          <InquiryLink site={site} topic="services" />
        </div>
      </section>
    </>
  )
}

export function ServicePage({ site }: SiteProps) {
  const { lang, u, id } = site,
    t = translate(lang),
    item = site.items[id]!
  const practice = practices.find((p) => p.items.some((k) => k === id))!
  return (
    <>
      <Mast
        site={site}
        lead={item.lead}
        variant="service-detail-head"
        extra={
          <PageLink
            site={site}
            to="services"
            label={u[practice.label]}
            fragment={practice.id}
            className="crumb-area"
          />
        }
      />
      <article className="wrap detail service-detail">
        <div className="detail-rail">
          <h2>{t(u.serviceScope)}</h2>
          <InquiryLink site={site} topic={id} />
        </div>
        <div className="detail-copy">
          {item.points.map(([h, p]) => (
            <section key={h}>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </section>
          ))}
          <section className="delivery">
            <h3>{t(u.handover)}</h3>
            <p>{t(item.delivery!)}</p>
          </section>
          <div className="detail-note">
            <h2>{t(u.acceptance)}</h2>
            <p>{t(item.take)}</p>
          </div>
        </div>
      </article>
      <ReadingList site={site} title={u.otherServices} all="services" />
    </>
  )
}

function MarketSections({ site }: SiteProps) {
  const { lang, id, u } = site,
    t = translate(lang)
  if (!isAudience(id)) return null
  const market = markets[id]
  const own = practices.find((p) => "buyer" in p && p.buyer === id)
  return (
    <>
      {own && (
        <>
          <PracticeBand site={site} practice={own} buyer />
          <div className="wrap across">
            <h2>{t(u.serviceNav)}</h2>
            {practices
              .filter((p) => !("buyer" in p))
              .map((p) => (
                <Jump key={p.id} site={site} to="services" fragment={p.id} label={u[p.label]} />
              ))}
          </div>
        </>
      )}
      <section className="wrap list-group buyer-index">
        <div>
          <h2>{t(u.related)}</h2>
          <Jump site={site} to="products" label={u.exploreAll} />
        </div>
        <Rows lang={lang} rows={market.products.map(site.row)} />
      </section>
      <section className="market-example">
        <div className="wrap">
          <div className="market-art" data-photo={market.photo} aria-hidden="true" />
          <div>
            <span className="feature-label">{t(u.projectExample)}</span>
            <h2>{t(u[`${market.example}ExampleTitle`])}</h2>
            <p>{t(u[`${market.example}ExampleBody`])}</p>
            <div className="inline-links">
              {market.links.map((key) => (
                <Jump key={key} site={site} to={key} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export function Detail({ site }: SiteProps) {
  const { id, lang, u } = site,
    t = translate(lang),
    item = site.items[id]!
  const market = isAudience(id) ? markets[id] : null,
    company = id === "company",
    article = site.section === "resources",
    Heading = article ? "h2" : "h3"
  return (
    <>
      <Mast
        site={site}
        lead={item.lead}
        variant={company ? "company-head" : article ? "reading-head" : ""}
      />
      <article className="wrap detail">
        <div className="detail-rail">
          {article ? (
            <>
              <p>{t(u.index)}</p>
              <ul>
                {item.points.map(([name], i) => (
                  <li key={name}>
                    <a href={"#part-" + (i + 1)}>{t(name)}</a>
                  </li>
                ))}
              </ul>
              <Jump site={site} to="resources" label={u.allResources} />
            </>
          ) : (
            <>
              <h2>{t(market ? u.needs : u.work)}</h2>
              {market ? (
                <div className="buyer-actions">
                  <InquiryLink site={site} topic="demo" />
                  <InquiryLink site={site} topic="services" inline />
                </div>
              ) : (
                <InquiryLink site={site} topic="services" />
              )}
            </>
          )}
        </div>
        <div className="detail-copy">
          {item.points.map(([name, body], i) => (
            <section key={name} id={"part-" + (i + 1)}>
              <Heading>{t(name)}</Heading>
              <p>{t(body)}</p>
              {market && (
                <div className="inline-links">
                  {market.focus[i].map((key) => (
                    <Jump site={site} key={key} to={key} />
                  ))}
                </div>
              )}
            </section>
          ))}
          {item.worked && (
            <section>
              <h2>{t(u.worked)}</h2>
              <p>{t(item.worked)}</p>
            </section>
          )}
          <div className="detail-note">
            <h2>{t(market ? u.questions : company ? u.local : u.check)}</h2>
            <p>{t(company ? u.localDesc : item.take)}</p>
            {company && <Jump site={site} to="controls" />}
          </div>
        </div>
      </article>
      {market ? <MarketSections site={site} /> : <ReadingList site={site} />}
    </>
  )
}
