import { SectionTracker } from "./section-tracker"
import { getSite, type SiteProps } from "@/lib/content"
import type { Route } from "@/lib/routing"
import { Header, Footer } from "./shell"
import { Home } from "./home"
import { Detail, Directory, ProductPage, Services, ServicePage } from "./offerings"
import {
  ClinicalStory,
  QualityExample,
  Security,
  Questions,
  Specifications,
  Updates,
  DocumentPage,
} from "./resources"

function Content({ site }: SiteProps) {
  switch (site.id) {
    case "home":
      return <Home site={site} />
    case "audiences":
    case "products":
    case "resources":
      return <Directory site={site} />
    case "services":
      return <Services site={site} />
    case "clinical":
      return <ClinicalStory site={site} />
    case "qualityExample":
      return <QualityExample site={site} />
    case "controls":
      return <Security site={site} />
    case "planning":
      return <Questions site={site} />
    case "specifications":
      return <Specifications site={site} />
    case "updates":
      return <Updates site={site} />
  }
  if (site.section === "products") return <ProductPage site={site} />
  if (site.section === "services") return <ServicePage site={site} />
  if (site.items[site.id]) return <Detail site={site} />
  return <DocumentPage site={site} />
}
export function Website({ lang, id }: Route) {
  const site = getSite({ lang, id })
  return (
    <>
      <Header site={site} />
      <main id="main" tabIndex={-1}>
        <Content site={site} />
        {(id === "services" || id === "clinical") && <SectionTracker />}
      </main>
      <Footer site={site} />
    </>
  )
}
