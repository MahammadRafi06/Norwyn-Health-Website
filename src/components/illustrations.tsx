"use client"
import type { Copy } from "@/lib/content"
import { url, type Language } from "@/lib/routing"
import { AppScreens } from "./app-screens"
import { translate } from "./text"
import { Icon } from "./icons"
export function PrintButton({ label }: { label: string }) {
  return (
    <button className="nh-print" type="button" onClick={() => window.print()}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 8V2h12v6M6 18H2V8h20v10h-4M6 14h12v8H6zm10-3h3" />
      </svg>
      {label}
    </button>
  )
}

export function ProductSpotlight({
  lang,
  copy: v,
  screens,
  detail = false,
  quality = false,
}: {
  lang: Language
  copy: Copy["edition"]
  screens: Copy["screens"]
  detail?: boolean
  quality?: boolean
}) {
  const t = translate(lang)
  const feature = quality ? v.qualityFeature : v.contractFeature
  return (
    <section
      className="nh-example"
      id={detail ? "use-case" : undefined}
      tabIndex={detail ? -1 : undefined}
    >
      <div className="wrap nh-example-grid">
        <div className="nh-example-intro">
          <div className="nh-label">{t(feature.product)}</div>
          <h2>{t(detail ? v.contractDetail.title : feature.title)}</h2>
          <p>{t(detail ? v.contractDetail.description : feature.description)}</p>
          <a
            className="jump"
            href={detail ? "#implementation" : url(lang, quality ? "measure" : "contracts")}
          >
            {t(detail ? v.productDetails : feature.link)}
            <Icon />
          </a>
        </div>
        <AppScreens
          lang={lang}
          copy={screens}
          screens={quality ? ["campaign-results", "measure-library"] : ["vbc-initial", "vbc-corrected"]}
          lazy
        />
      </div>
    </section>
  )
}
