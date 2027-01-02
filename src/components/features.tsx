"use client"
import { useState } from "react"

import { url, type Language } from "@/lib/routing"
import type { UI } from "@/lib/content"
import { translate } from "./text"
import { Icon } from "./icons"

type Local = { lang: Language }
export function Report({
  lang,
  x,
  standalone = false,
}: Local & { x: UI["measureDemo"]; standalone?: boolean }) {
  const [version, setVersion] = useState(0),
    t = translate(lang)
  const total = 500,
    baseline = 385,
    added = version ? 15 : 0,
    met = baseline + added,
    remaining = total - met
  return (
    <section
      className={"evidence-demo" + (standalone ? " extra-demo" : "")}
      aria-labelledby="example-heading"
    >
      <div className="wrap evidence-grid">
        <div className="evidence-copy">
          <div className="topic-name">{t(x.eyebrow)}</div>
          <h2 id="example-heading">{t(x.heading)}</h2>
          <p>{t(x.body)}</p>
          <a href={url(lang, "qualityExample")} className="jump">
            {t(x.cta)}
            <Icon />
          </a>
        </div>
        <div className="measure-preview">
          <div className="measure-top">
            <strong>{t(x.title)}</strong>
            <div className="switcher" role="group" aria-label={x.version}>
              {x.versions.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  data-version={i}
                  aria-pressed={version === i}
                  onClick={() => setVersion(i)}
                >
                  {t(label)}
                </button>
              ))}
            </div>
          </div>
          <div role="status" aria-atomic="true">
            <div className="measure-result" data-figure={version}>
              <div className="measure-dial">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 160"
                  focusable="false"
                  fill="none"
                  strokeWidth={11}
                >
                  <circle cx="80" cy="80" r="71" stroke="#e0eee8" />
                  <circle
                    className="arc"
                    cx="80"
                    cy="80"
                    r="71"
                    pathLength={total}
                    stroke="#007965"
                    strokeDasharray={met + " " + remaining}
                  />
                </svg>
                <strong dir="ltr">
                  {(met * 100) / total}
                  <small>{lang === "ar" ? "٪" : "%"}</small>
                </strong>
                <span>{t(x.rate)}</span>
              </div>
              <dl>
                {[total, met, remaining].map((n, i) => (
                  <div key={i}>
                    <dt>{t(x.labels[i])}</dt>
                    <dd dir="ltr">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="nh-target" role="status" aria-atomic="true">
            <strong>
              {t(x.detail.target)} <bdi dir="ltr">{lang === "ar" ? "80٪" : "80%"}</bdi>
            </strong>
            <span>{t(x.detail.estimate[version])}</span>
          </div>
          <details className="nh-proof">
            <summary>{t(x.detail.heading)}</summary>
            <table>
              <thead>
                <tr>
                  {x.detail.labels.map((label) => (
                    <th key={label} scope="col">
                      {t(label)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[baseline, added, remaining, total].map((value, i) => (
                  <tr key={x.detail.rows[i]}>
                    <th scope="row">{t(x.detail.rows[i])}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <div className="measure-bottom">{t(x.note)}</div>
        </div>
      </div>
    </section>
  )
}
export function CaseStudies({
  lang,
  items,
  title,
  audience,
}: Local & { items: UI["sampleCase"]; title: string; audience: string }) {
  const [index, select] = useState(0),
    t = translate(lang)
  return (
    <div className="cover-art project-examples">
      <div className="case-head">
        <p>{t(title)}</p>
        <div className="case-options" role="group" aria-label={audience}>
          {items.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              data-case={i}
              aria-pressed={index === i}
              aria-controls={"case-" + i}
              onClick={() => select(i)}
            >
              {t(label)}
            </button>
          ))}
        </div>
      </div>
      <div className="case-panels" aria-live="polite" aria-atomic="true">
        {items.map((entry, i) => (
          <article key={entry.title} id={"case-" + i} hidden={index !== i}>
            <h3>{t(entry.title)}</h3>
            <p>{t(entry.question)}</p>
            <ol>
              {entry.steps.map((s) => (
                <li key={s}>{t(s)}</li>
              ))}
            </ol>
            <a className="jump" href={url(lang, i ? "coordination" : "claims")}>
              {t(entry.cta)}
              <Icon />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
