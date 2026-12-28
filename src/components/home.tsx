import { families, practices, featured, audiences } from "@/content/site"
import { isConsultation, type SiteProps } from "@/lib/content"
import { translate } from "./text"
import { Icon, Pictogram } from "./icons"
import { Jump } from "./links"
import { Hero, Expertise, Report } from "./features"
import { Rows, ReadingList } from "./sections"
import { Contact } from "./contact"

function Inquiries({ site }: SiteProps) {
  const { lang, u, c } = site,
    f = c.contact
  const groups = families.map((g) => ({
    label: u[g.id],
    options: g.items.map((id) => {
      const name = c.offering[id].product
      return {
        id,
        label: lang === "ar" ? site.title(id) + " · \u2066" + name + "\u2069" : name,
        consultation: isConsultation(id),
      }
    }),
  }))
  return (
    <Contact
      lang={lang}
      form={f}
      labels={{ mode: u.serviceMode, topic: u.selectTopic }}
      sales={{ title: u.salesContact, intro: u.salesAsk, send: u.salesRequest }}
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
            options: p.items.map((id) => ({ id, label: site.title(id) })),
          })),
        },
      }}
    />
  )
}
export function Home({ site }: SiteProps) {
  const { lang, c, u, href, title, intro } = site,
    t = translate(lang)
  const { story, coverLabel, coverTopics, prev, next } = u
  return (
    <>
      <Hero lang={lang} content={c.slides} labels={{ story, coverLabel, coverTopics, prev, next }} />
      <section className="audience-band">
        <div className="wrap audience-links">
          <h2>{t(u.audiences)}</h2>
          {audiences.map((id) => (
            <a href={href(id)} key={id}>
              <Pictogram name={id} />
              <div>
                <h3>{t(title(id))}</h3>
                <p>{t(intro(id))}</p>
              </div>
              <Icon name="out" />
            </a>
          ))}
        </div>
      </section>
      <section className="portfolio">
        <div className="wrap show-grid">
          <div className="section-name">
            <div>
              <h2>{t(u.productHeading)}</h2>
              <p>{t(u.productShort)}</p>
            </div>
            <Jump site={site} to="products" label={u.exploreAll} />
          </div>
          <Rows rows={featured.map(site.row)} lang={lang} />
        </div>
      </section>
      <section className="expertise wrap">
        <div className="expertise-heading">
          <h2>{t(u.serviceHeading)}</h2>
          <p>{t(u.serviceIntro)}</p>
        </div>
        <Expertise lang={lang} items={u.expertise} all={u.seeAll} />
      </section>
      <Report lang={lang} x={u.measureDemo} />
      <ReadingList
        site={site}
        title={u.insightHeading}
        keys={["qualityExample", "rateGuide", "fileGuide"]}
        all="resources"
      />
      <Inquiries site={site} />
    </>
  )
}
