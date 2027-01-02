"use client"
import { useState } from "react"
import type { Copy } from "@/lib/content"
import { url, type Language } from "@/lib/routing"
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
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
export function ContractExample({
  lang,
  copy: v,
  detail = false,
}: {
  lang: Language
  copy: Copy["edition"]
  detail?: boolean
}) {
  const [corrected, setCorrected] = useState(false)
  const t = translate(lang),
    budget = 12000000,
    spending = 11400000,
    savings = budget - spending,
    rate = corrected ? 79.8 : 80.2,
    payment = rate >= 80 ? savings * 0.5 : 0
  return (
    <section
      className="nh-example"
      id={detail ? "use-case" : undefined}
      tabIndex={detail ? -1 : undefined}
    >
      <div className="wrap nh-example-grid">
        <div>
          <div className="nh-label">{t(v.proof)}</div>
          <h2>{t(v.proofTitle)}</h2>
          <p>{t(detail ? v.contractDetail : v.proofText)}</p>
          {!detail && (
            <a className="jump" href={url(lang, "contracts")}>
              {t(v.proofLink)}
              <Icon />
            </a>
          )}
        </div>
        <div className="nh-contract">
          <div className="nh-contract-head">
            <strong>{v.terms}</strong>
            <span>{v.illustration}</span>
          </div>
          <p>{v.termsLead}</p>
          <dl className="nh-budget">
            {[budget, spending, savings].map((val, i) => (
              <div key={val}>
                <dt>{[v.budget, v.actual, v.savings][i]}</dt>
                <dd dir="ltr">{currency.format(val)}</dd>
              </div>
            ))}
          </dl>
          <div className="nh-compare" role="group" aria-label={v.versions}>
            {[v.first, v.second].map((label, i) => (
              <button
                type="button"
                aria-pressed={corrected === !!i}
                key={label}
                onClick={() => setCorrected(!!i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div role="status" aria-atomic="true">
            <dl className="nh-payout">
              <div>
                <dt>{v.rate}</dt>
                <dd dir="ltr">
                  {rate}
                  {lang === "ar" ? "٪" : "%"}
                </dd>
              </div>
              <div>
                <dt>{v.payout}</dt>
                <dd dir="ltr">{currency.format(payment)}</dd>
              </div>
            </dl>
            <p>{corrected ? v.explainB : v.explainA}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
