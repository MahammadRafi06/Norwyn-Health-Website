"use client"
import { useState, useRef } from "react"
import { slides, expertise } from "@/content/site"
import { url, type Language } from "@/lib/routing"
import type { UI, Copy } from "@/lib/content"
import { translate } from "./text"
import { Icon } from "./icons"

type Local = { lang: Language }
export function Hero({
  lang,
  content,
  labels,
}: Local & {
  content: Copy["slides"]
  labels: Pick<UI, "story" | "coverLabel" | "coverTopics" | "prev" | "next">
}) {
  const t = translate(lang),
    [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const step = (delta: number) => (active + delta + content.length) % content.length
  const current = content[active]
  return (
    <section className="spotlight" aria-label={labels.story} data-view={active}>
      <div className="wrap feature-body">
        <div className="feature-copy" aria-live="polite" aria-atomic="true">
          <div className="focus-slide">
            <div className="feature-label">{t(labels.coverLabel)}</div>
            <h1>
              <span data-heading={active}>
                {current.lines.map((line, i) => (
                  <span key={line}>
                    {t(line)}
                    {i === 0 ? " " : ""}
                  </span>
                ))}
              </span>
            </h1>
            <div data-panel={active}>
              <p>{t(current.body)}</p>
              <div className="feature-links">
                <a className="button white" href={url(lang, slides[active].primary)}>
                  {t(current.primary)}
                  <Icon />
                </a>
                <a className="more" href={url(lang, slides[active].secondary)}>
                  {t(current.secondary)}
                  <Icon />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="controls"
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
            e.preventDefault()
            const target = step((e.key === "ArrowLeft" ? -1 : 1) * (lang === "ar" ? -1 : 1))
            setActive(target)
            if ((e.target as Element).closest(".progress")) refs.current[target]?.focus()
          }}
        >
          <div className="turn">
            <button
              type="button"
              data-step="-1"
              aria-label={labels.prev}
              onClick={() => setActive(step(-1))}
            >
              <Icon name="back" />
            </button>
            <button
              type="button"
              data-step="1"
              aria-label={labels.next}
              onClick={() => setActive(step(1))}
            >
              <Icon />
            </button>
          </div>
          <div className="progress">
            <span className="position" dir="ltr">
              {String(active + 1).padStart(2, "0")}
            </span>
            {labels.coverTopics.map((name, i) => (
              <button
                type="button"
                ref={(el) => {
                  refs.current[i] = el
                }}
                key={name}
                data-jump={i}
                aria-label={name}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span>{t(name)}</span>
              </button>
            ))}
            <span dir="ltr">{String(content.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
export function Expertise({ lang, items, all }: Local & { items: UI["expertise"]; all: string }) {
  const [active, setActive] = useState(0),
    t = translate(lang)
  return (
    <div className="expertise-layout">
      <div className="expertise-rows">
        {items.map((item, i) => (
          <details
            name="practice"
            key={item.heading}
            data-scene={expertise[i].photo}
            open={active === i}
            onToggle={(e) => {
              if (e.currentTarget.open) setActive(i)
            }}
          >
            <summary>
              {t(item.heading)}
              <span aria-hidden="true" />
            </summary>
            <p>{t(item.body)}</p>
            <div className="inline-links">
              {(["primary", "secondary"] as const).map((key) => (
                <a key={key} href={url(lang, expertise[i][key])} className="jump">
                  {t(item[key])}
                  <Icon />
                </a>
              ))}
            </div>
          </details>
        ))}
        <a className="jump all-expertise" href={url(lang, "services")}>
          {t(all)}
          <Icon />
        </a>
      </div>
      <div className="expertise-photo" data-photo={expertise[active].photo} aria-hidden="true" />
    </div>
  )
}
export function Report({
  lang,
  x,
  standalone = false,
}: Local & { x: UI["measureDemo"]; standalone?: boolean }) {
  const [version, setVersion] = useState(0),
    t = translate(lang)
  const total = 500,
    met = version ? 400 : 385,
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
            <a className="jump" href={url(lang, i ? "coordination" : "programme")}>
              {t(entry.cta)}
              <Icon />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
