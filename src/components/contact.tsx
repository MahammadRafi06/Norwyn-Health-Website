"use client"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { url, type Language } from "@/lib/routing"
import type { Copy } from "@/lib/content"
import { translate } from "./text"
type Group = { label: string; options: { id: string; label: string; consultation?: boolean }[] }
type Mode = "contact" | "product" | "service"
type ContactCopy = { title: string; intro: string; send: string }
type ModeCopy = ContactCopy & { tab: string; general: string; groups: Group[] }
type FormProps = {
  lang: Language
  form: Copy["contact"]
  labels: { mode: string; topic: string }
  modes: Record<Mode, ModeCopy>
  sales: ContactCopy
}
type Field = keyof FormProps["form"]["fields"]
const fields: Field[] = ["name", "email", "organisation", "country", "message"]
const autoComplete = {
  name: "name",
  email: "email",
  organisation: "organization",
  country: "country-name",
  message: "off",
}
const modeIds: Mode[] = ["contact", "product", "service"]
const initial = { contact: "contact", service: "services", product: "" }
export function Contact({ lang, form: f, labels, modes, sales }: FormProps) {
  const t = translate(lang)
  const [mode, setMode] = useState<Mode>("contact")
  const [chosen, setChosen] = useState(initial)
  const [errors, setErrors] = useState<Field[]>([])
  const [success, setSuccess] = useState(false)
  const receipt = useRef<HTMLDivElement>(null)
  const interest = chosen[mode],
    current = modes[mode]
  const copy = current.groups.some((group) =>
    group.options.some((option) => option.id === interest && option.consultation),
  )
    ? sales
    : current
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
      setSuccess(false)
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
  useEffect(() => {
    if (success) receipt.current?.focus()
  }, [success])
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const invalid = fields.filter((id) => {
      const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>("#field-" + id)!
      return (
        (input.required && !input.value.trim()) ||
        !input.validity.valid ||
        (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()))
      )
    })
    setErrors(invalid)
    if (invalid.length) {
      form.querySelector<HTMLElement>("#field-" + invalid[0])?.focus()
      return
    }
    // Review builds validate locally. No serialized field names, storage, or network requests.
    form.reset()
    setSuccess(true)
  }
  const [before, after] = f.previewPolicy.split("{notice}")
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
                onClick={() => {
                  setSuccess(false)
                  setMode(key)
                }}
              >
                {t(modes[key].tab)}
              </button>
            ))}
          </div>
          <h2 id="demo-name">{t(copy.title)}</h2>
          <p>{t(copy.intro)}</p>
          <small className="preview-disclosure">{t(f.preview)}</small>
        </div>
        <div className="form-wrap">
          <form
            method="get"
            action={url(lang, "fallback")}
            noValidate
            autoComplete="off"
            aria-labelledby="demo-name"
            onSubmit={submit}
            hidden={success}
          >
            <p className="required-fields">{t(f.required)}</p>
            {errors.length > 0 && (
              <div className="form-errors" role="alert">
                <p>{t(f.invalid)}</p>
                <ul>
                  {errors.map((id) => (
                    <li key={id}>
                      <a href={"#field-" + id}>{t(f.fields[id][1])}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="fields">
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
              {fields.map((id) => {
                const [label, message] = f.fields[id],
                  long = id === "message"
                const attrs = {
                  id: "field-" + id,
                  required: !long && id !== "country",
                  maxLength: long ? 1000 : 180,
                  "aria-invalid": errors.includes(id) || undefined,
                  "aria-describedby": (long ? "warning " : "") + "error-" + id,
                  onInput: () => {
                    if (errors.includes(id)) setErrors(errors.filter((x) => x !== id))
                  },
                }
                return (
                  <div className={"input-group field-" + id} key={id}>
                    <label htmlFor={attrs.id}>{t(label)}</label>
                    {long ? (
                      <>
                        <small id="warning">{t(f.hint)}</small>
                        <textarea {...attrs} dir="auto" rows={2} />
                      </>
                    ) : (
                      <input
                        {...attrs}
                        type={id === "email" ? "email" : "text"}
                        dir={id === "email" ? "ltr" : "auto"}
                        autoComplete={autoComplete[id]}
                      />
                    )}
                    <span id={"error-" + id} className="error" hidden={!errors.includes(id)}>
                      {t(message)}
                    </span>
                  </div>
                )
              })}
            </div>
            <p className="privacy-hint">
              {t(before)}
              <a href={url(lang, "privacy")}>{t(f.notice)}</a>
              {t(after)}
            </p>
            <button className="button submit" type="submit">
              {t(copy.send)}
            </button>
          </form>
          <div ref={receipt} className="receipt" tabIndex={-1} hidden={!success}>
            <h3>{t(f.confirmation)}</h3>
            <p>{t(f.receiptText)}</p>
            <button
              type="button"
              className="return-form"
              onClick={() => {
                setSuccess(false)
                requestAnimationFrame(() => document.getElementById("field-name")?.focus())
              }}
            >
              {t(f.again)}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
