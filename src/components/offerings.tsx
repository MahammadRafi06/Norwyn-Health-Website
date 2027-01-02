import {
  audiences,
  families,
  portfolio,
  serviceProducts,
  markets,
  practices,
  serviceUse,
  reading,
} from "@/content/site"
import { isAudience, type SiteProps, type Practice, type Product } from "@/lib/content"
import { Mast, Rows, ReadingList } from "./sections"
import { Jump, PageLink, InquiryLink } from "./links"
import { Icon } from "./icons"
import { ContractExample, PrintButton } from "./illustrations"
import { Pictogram } from "./icons"
import { translate, SuiteMark } from "./text"
import { Report, CaseStudies } from "./features"
import { Catalogue } from "./catalogue"

export function Directory({ site }: SiteProps) {
  const { lang, id, u, row } = site,
    t = translate(lang)
  const { filter, all, familyFilter, allAreas, countLabel, clearFilter } = u
  return (
    <>
      <Mast site={site} title={id === "products" ? u.suiteTitle : undefined}>
        {id === "products" && <Jump site={site} to="platform" label={site.v.viewPlatform} />}
      </Mast>
      <div className="wrap listing">
        {id === "products" ? (
          <>
            <Catalogue
              lang={lang}
              labels={{ filter, all, familyFilter, allAreas, countLabel, clearFilter }}
              groups={portfolio(lang).map((f) => ({ id: f.id, label: u[f.id], rows: f.items.map(row) }))}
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
  const family = families.find((f) => f.items.some((key) => key === id))!
  const examples = site.v.workSamples
  const sample = Object.hasOwn(examples, id) ? examples[id as keyof typeof examples] : undefined
  return (
    <article className="solution">
      <header className="nh-product">
        <div className="wrap nh-product-grid">
          <div>
            <nav className="crumbs" aria-label={u.navPath}>
              <PageLink site={site} to="home" />
              <Icon />
              <PageLink site={site} to="products" />
              <Icon />
              <PageLink site={site} to="products" fragment={"area-" + family.id} label={u[family.id]} />
            </nav>
            <div className="signature">
              <SuiteMark product={item.product} />
            </div>
            <h1 className="nh-display">{t(item.headline)}</h1>
            <p>{t(item.lead)}</p>
            <div className="solution-cta nh-actions">
              <a className="button primary" href="#use-case">
                {t(u.seeProduct)}
                <Icon />
              </a>
              <PrintButton label={site.v.download} />
            </div>
          </div>
          <dl className="nh-flow">
            {item.points.map(([term], i) => (
              <div key={term}>
                <dt>
                  <Pictogram name={["population", "enterprise", "validation"][i]} />
                  {t(term)}
                </dt>
                <dd>{t(item.highlights[i])}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <nav className="nh-anchors" aria-label={site.v.productNav}>
        <div className="wrap">
          {[
            ["benefit-title", u.functions],
            ["use-case", site.v.example],
            ["implementation", site.v.productDetails],
          ].map(([anchor, label]) => (
            <a key={anchor} href={"#" + anchor}>
              {t(label)}
            </a>
          ))}
        </div>
      </nav>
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
      {id === "contracts" ? (
        <ContractExample lang={lang} copy={site.v} detail />
      ) : (
        <section className="application" id="use-case" tabIndex={-1}>
          <div className="wrap">
            <div>
              <div className="feature-label">{t(u.buyerCase)}</div>
              <h2>{t(item.caseTitle)}</h2>
            </div>
            <div>
              <p>{t(item.take)}</p>
              {sample && (
                <div className="nh-sample">
                  <h3>{t(site.v.breakdown)}</h3>
                  <dl>
                    {sample.rows.map(([value, label]) => (
                      <div key={label}>
                        <dt>{t(label)}</dt>
                        <dd dir="ltr">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p>{t(sample.body)}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
      {id === "measure" && <Report lang={lang} x={u.measureDemo} standalone />}
      <section id="implementation" className="wrap nh-accept">
        <div>
          <span className="nh-label">{t(site.v.atGlance)}</span>
          <h2>{t(item.label)}</h2>
        </div>
        <div>
          <dl className="nh-plan">
            {[
              [site.v.who, item.users],
              [site.v.inputs, item.source],
              [site.v.outputs, item.result],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{t(label)}</dt>
                <dd>{t(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="inline-links">
            {site.v.guides.some(({ product }) => product === id) && (
              <Jump site={site} to="updates" fragment={"guide-" + id} label={site.v.guideLink} />
            )}
            <InquiryLink site={site} topic={id} inline />
            <Jump site={site} to="controls" />
          </div>
        </div>
      </section>
      <ReadingList site={site} all="products" />
    </article>
  )
}

function PracticeBand({
  site,
  practice: p,
  buyer,
}: SiteProps &
  ({ practice: Practice; buyer?: never } | { buyer: keyof typeof serviceUse; practice?: never })) {
  const { lang, u, href } = site,
    t = translate(lang)
  return (
    <section className="practice-band" id={buyer ? "related-services" : p.id} tabIndex={-1}>
      <div className="wrap practice-layout">
        <div className="practice-title">
          <h2>
            {t(
              buyer
                ? site.id === "payers"
                  ? u.serviceForPlan
                  : site.id === "providers"
                    ? u.serviceForCare
                    : site.v.relatedServices
                : u[p.label],
            )}
          </h2>
          {!buyer && <p>{t(u[p.intro])}</p>}
          {buyer && <Jump site={site} to="services" label={u.seeAll} />}
        </div>
        <div className="service-list">
          {(buyer ? serviceUse[buyer] : p.items).map((key) => (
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
          {["integration", "analytics", "programme", "authorisation", "engineering"].includes(id) && (
            <div className="inline-links">
              <Jump
                site={site}
                to="specifications"
                fragment="fhir-integration"
                label={site.v.standardsLink}
              />
            </div>
          )}
        </div>
        <div className="detail-copy">
          {item.points.map(([h, p]) => (
            <section key={h}>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </section>
          ))}
          <section className="delivery">
            <h3>{t(site.v.delivery)}</h3>
            <p>{t(item.delivery!)}</p>
          </section>
          <section>
            <h3>{t(site.v.partnership)}</h3>
            <p>{t(site.v.engagementModels[practice.id])}</p>
          </section>
          <div className="detail-note">
            <h2>{t(site.v.illustration)}</h2>
            <p>{t(item.take)}</p>
          </div>
        </div>
      </article>
      <ReadingList
        site={site}
        title={site.v.serviceLinks}
        all="services"
        keys={[...site.more, serviceProducts[id as keyof typeof serviceProducts]]}
      />
    </>
  )
}

function MarketSections({ site }: SiteProps) {
  const { lang, id, u } = site,
    t = translate(lang)
  if (!isAudience(id)) return null
  const market = markets[id]
  return (
    <>
      <PracticeBand site={site} buyer={id} />
      <div className="wrap across">
        <h2>{t(u.serviceNav)}</h2>
        {practices.map((p) => (
          <Jump key={p.id} site={site} to="services" fragment={p.id} label={u[p.label]} />
        ))}
      </div>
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
    article = site.section === "resources",
    Heading = article ? "h2" : "h3"
  return (
    <>
      <Mast site={site} lead={item.lead} variant={article ? "reading-head" : ""}>
        {article && (
          <p className="nh-byline">
            {t(site.v.byline)} <span aria-hidden="true"> · </span>{" "}
            <time dateTime="2026-12-29">{site.v.published}</time>
          </p>
        )}
        {market && (
          <div className="nh-actions">
            <InquiryLink site={site} topic="demo" />
            <InquiryLink site={site} topic="services" inline />
          </div>
        )}
      </Mast>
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
                <Jump site={site} to={id} fragment="related-services" label={site.v.relatedServices} />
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
            <h2>{t(market ? u.questions : u.check)}</h2>
            <p>{t(item.take)}</p>
          </div>
        </div>
      </article>
      {id === "settlementGuide" && <ContractExample lang={lang} copy={site.v} />}
      {market ? <MarketSections site={site} /> : <ReadingList site={site} />}
    </>
  )
}
