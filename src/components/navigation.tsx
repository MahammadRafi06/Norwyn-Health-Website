"use client"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Icon } from "./icons"
import { Search, type SearchLabels } from "./search"
import { url, type Language, type Page } from "@/lib/routing"

export function LanguageLink({ lang, id, label }: { lang: Language; id: Page; label: string }) {
  const other = lang === "en" ? "ar" : "en",
    base = url(other, id)
  return (
    <a
      className="language"
      href={base}
      hrefLang={other}
      lang={other}
      dir={other === "ar" ? "rtl" : "ltr"}
      onClick={(event) => {
        let anchor = location.hash.split("#").pop() ?? ""
        const interest = document.querySelector<HTMLSelectElement>("#field-interest")
        const form = interest?.closest(".demo")?.getBoundingClientRect()
        if (
          interest &&
          form &&
          (anchor === "contact" ||
            anchor === "request-a-demo" ||
            anchor.startsWith("interest-") ||
            (form.bottom > 0 && form.top < innerHeight - 80))
        ) {
          anchor =
            interest.value === "contact"
              ? "contact"
              : interest.value
                ? "interest-" + interest.value
                : "request-a-demo"
        }
        // Only carry public section identifiers. Never pass arbitrary fragments or form values.
        const section = document.getElementById(anchor)
        const keep = section?.matches(
          ".target,.list-group,.practice-band,.demo,.spec-sections section,.moment,.topic,.nh-guide,.nh-tour",
        )
        event.currentTarget.href = base + (keep ? "#" + anchor : "")
      }}
    >
      <Icon name="globe" />
      {label}
    </a>
  )
}

type BarProps = {
  lang: Language
  labels: SearchLabels
  main: string
  brand: ReactNode
  language: ReactNode
  call: ReactNode
  children: ReactNode
  recovery: ReactNode
}
export function Navigation({ lang, labels, main, brand, language, call, children, recovery }: BarProps) {
  const [mobile, setMobile] = useState(false)
  const header = useRef<HTMLElement>(null)
  const drawer = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (mobile) header.current?.querySelector<HTMLElement>("#navigation summary")?.focus()
  }, [mobile])
  function dismiss() {
    setMobile(false)
    header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((d) => {
      d.open = false
    })
  }
  useEffect(() => {
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) dismiss()
    }
    const desktop = matchMedia("(min-width: 1160px)")
    desktop.addEventListener("change", dismiss)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    return () => {
      desktop.removeEventListener("change", dismiss)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
    }
  }, [])
  return (
    <header
      id="top"
      ref={header}
      className={"masthead" + (mobile ? " nav-visible" : "")}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || header.current?.querySelector("dialog[open]")) return
        const opened = header.current?.querySelector<HTMLDetailsElement>("details[open]")
        if (opened) {
          opened.open = false
          opened.querySelector("summary")?.focus()
        } else if (mobile) {
          dismiss()
          drawer.current?.focus()
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) dismiss()
      }}
    >
      <div className="wrap topbar">
        <span className="wordmark">{brand}</span>
        <nav className="mainnav" id="navigation" aria-label={main}>
          {children}
          <div className="mobile-request">{call}</div>
        </nav>
        <div className="actions">
          <Search lang={lang} labels={labels} onOpen={dismiss}>
            {recovery}
          </Search>
          {language}
          {call}
          <button
            type="button"
            ref={drawer}
            className="drawer"
            aria-expanded={mobile}
            aria-controls="navigation"
            aria-label={main}
            onClick={() => (mobile ? dismiss() : setMobile(true))}
          >
            <Icon name="menu" />
            <Icon name="close" />
          </button>
        </div>
      </div>
    </header>
  )
}
