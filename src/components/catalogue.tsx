"use client"
import { useEffect, useRef, useState } from "react"
import { productUse } from "@/content/site"
import type { Audience, UI } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { Rows, type Row } from "./rows"
import { translate } from "./text"
type Props = {
  lang: Language
  groups: { id: string; label: string; rows: Row[] }[]
  markets: { id: Audience; label: string }[]
  labels: Pick<UI, "filter" | "all" | "familyFilter" | "allAreas" | "countLabel" | "clearFilter">
}
export function Catalogue({ lang, groups, markets, labels }: Props) {
  const t = translate(lang)
  const [use, setUse] = useState<Audience | "all">("all")
  const [area, setArea] = useState("all")
  const first = useRef<HTMLSelectElement>(null)
  function reset() {
    setArea("all")
    setUse("all")
  }
  useEffect(() => {
    function reveal() {
      const id = location.hash.split("#").pop()
      if (id?.startsWith("area-")) {
        reset()
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      }
    }
    window.addEventListener("hashchange", reveal)
    return () => window.removeEventListener("hashchange", reveal)
  }, [])
  const filtered = groups.map((g) => ({
    ...g,
    rows: g.rows.filter((r) => use === "all" || productUse[use].some((k) => k === r.key)),
  }))
  const visible = filtered.filter((g) => g.rows.length && (area === "all" || g.id === area))
  const total = visible.reduce((n, g) => n + g.rows.length, 0)
  return (
    <>
      <div className="catalogue">
        <div>
          <label htmlFor="use">{t(labels.filter)}</label>
          <select
            id="use"
            ref={first}
            value={use}
            onChange={(e) => {
              const market = e.target.value as Audience | "all"
              setUse(market)
              if (
                market !== "all" &&
                !groups
                  .find((g) => g.id === area)
                  ?.rows.some((row) => productUse[market].some((key) => key === row.key))
              )
                setArea("all")
            }}
          >
            <option value="all">{labels.all}</option>
            {markets.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="area">{t(labels.familyFilter)}</label>
          <select id="area" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">{labels.allAreas}</option>
            {filtered.map((g) => (
              <option key={g.id} value={g.id} disabled={!g.rows.length}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
        <output htmlFor="use area" aria-live="polite">
          {t(labels.countLabel)} · {total}
        </output>
        <button
          data-clear-filter=""
          type="button"
          disabled={area === "all" && use === "all"}
          onClick={() => {
            reset()
            first.current?.focus()
          }}
        >
          {t(labels.clearFilter)}
        </button>
      </div>
      {filtered.map((g) => (
        <section
          key={g.id}
          id={"area-" + g.id}
          className="list-group"
          tabIndex={-1}
          hidden={!visible.includes(g)}
        >
          <h2>{t(g.label)}</h2>
          <Rows rows={g.rows} lang={lang} />
        </section>
      ))}
    </>
  )
}
