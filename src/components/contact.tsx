"use client"
import { useEffect, useState } from "react"
import company from "@/content/company.json" with { type: "json" }
import { url, type Page, type Language } from "@/lib/routing"
import type { Copy } from "@/lib/content"
import { translate } from "./text"
type Group = { label: string; options: { id: Page; label: string; features: string[] }[] }
type Mode = "contact" | "product" | "service"
type ContactCopy = { title: string; intro: string; send: string }
type ModeCopy = ContactCopy & { tab: string; general: string; groups: Group[] }
type FormProps = {
  lang: Language
  form: Copy["contact"]
  labels: { mode: string; topic: string }
  modes: Record<Mode, ModeCopy>
}
const modeIds: Mode[] = ["contact", "product", "service"]
const initial = { contact: "contact", service: "services", product: "" }
export function Contact({ lang, form: f, labels, modes }: FormProps) {
  const t = translate(lang)
  const [mode, setMode] = useState<Mode>("contact")
  const [chosen, setChosen] = useState(initial)
  const interest = chosen[mode],
    current = modes[mode]
  const selection = current.groups
    .flatMap((group) => group.options)
    .find((option) => option.id === interest)

  const fallback = {
    contact: { title: f.next, features: f.features, to: "platform", action: f.platform },
    product: {
      title: f.productHeading,
      features: current.groups.map(({ label }) => label),
      to: "products",
      action: f.allProducts,
    },
    service: {
      title: f.serviceHeading,
      features: current.groups.map(({ label }) => label),
      to: "services",
      action: f.allServices,
    },
  } as const
  const overview = fallback[mode]
  const subject = [current.title, selection?.label]
    .filter(Boolean)
    .join(" · ")
    .replace(/[\u2066-\u2069]/g, "")
  useEffect(() => {
    function choose() {
      const fragment = location.hash.split("#").pop()
      if (!fragment) return
      const topic = fragment.replace(/^interest-/, "")
      const next = modeIds.find((key) =>
        fragment === "request-a-demo"
          ? key === "product"
          : initial[key] === topic ||
            modes[key].groups.some((g) => g.options.some((o) => o.id === topic)),
      )
      if (!next) return
      setChosen((prev) => ({ ...prev, [next]: fragment === "request-a-demo" ? "" : topic }))
      setMode(next)
    }
    choose()
    function onSameTarget(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null
      if (link && link.hash && link.hash === location.hash) choose()
    }
    document.addEventListener("click", onSameTarget)
    window.addEventListener("hashchange", choose)
    return () => {
      window.removeEventListener("hashchange", choose)
      document.removeEventListener("click", onSameTarget)
    }
  }, [modes])
  const [before, after] = (company.sales ? f.previewPolicy : f.privacy).split("{notice}")
  return (
    <section className="demo inverse" id="request-a-demo" aria-labelledby="demo-name">
      <div className="wrap halves">
        <div className="demo-text">
          <span className="target" id="contact" />
          <span className="target" id="interest-services" />
          {modeIds.flatMap((key) =>
            modes[key].groups.flatMap((g) =>
              g.options.map((o) => <span className="target" key={o.id} id={"interest-" + o.id} />),
            ),
          )}
          <div className="request-modes" role="group" aria-label={labels.mode}>
            {modeIds.map((key) => (
              <button
                key={key}
                type="button"
                data-mode={key}
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
              >
                {t(modes[key].tab)}
              </button>
            ))}
          </div>
          <h2 id="demo-name">{t(current.title)}</h2>
          <p>{t(current.intro)}</p>
          {company.sales && (
            <p className="nh-recipient">
              <a href={"mailto:" + company.sales}>
                <bdi dir="ltr">{company.sales}</bdi>
              </a>
            </p>
          )}
          {company.phone && (
            <p>
              <a href={"tel:" + company.phone.replace(/[^+0-9]/g, "")}>
                <bdi dir="ltr">{company.phone}</bdi>
              </a>
            </p>
          )}
        </div>
        <div className="form-wrap nh-inquiry">
          <div className="input-group interest" hidden={mode === "contact"}>
            <label htmlFor="field-interest">{t(labels.topic)}</label>
            <select
              id="field-interest"
              value={interest}
              onChange={(e) => setChosen({ ...chosen, [mode]: e.target.value })}
            >
              <option value={initial[mode]}>{current.general}</option>
              {current.groups.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => (
                    <option value={o.id} key={o.id}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          {company.sales ? (
            <>
              <a
                className="button submit"
                href={"mailto:" + company.sales + "?subject=" + encodeURIComponent(subject)}
              >
                {t(current.send)}
              </a>
              <p>{t(f.instructions)}</p>
              <small className="preview-disclosure">{t(f.preview)}</small>
            </>
          ) : (
            <>
              <h3>{t(selection?.label ?? overview.title)}</h3>
              <ul>
                {(selection?.features ?? overview.features).map((feature) => (
                  <li key={feature}>{t(feature)}</li>
                ))}
              </ul>
              <a className="button submit" href={url(lang, selection?.id ?? overview.to)}>
                {t(selection ? (mode === "product" ? f.see : f.serviceDetails) : overview.action)}
              </a>
            </>
          )}
          <p className="privacy-hint">
            {t(before)}
            <a href={url(lang, "privacy")}>{t(f.notice)}</a>
            {t(after)}
          </p>
        </div>
      </div>
    </section>
  )
}
