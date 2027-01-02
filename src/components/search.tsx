"use client"
import { useMemo, useRef, useState, type ReactNode } from "react"
import type { SearchRecord, UI } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { Icon } from "./icons"
import { translate } from "./text"

type Labels = Pick<
  UI,
  "searchLabel" | "search" | "close" | "searchInput" | "suggestions" | "results" | "noMatch" | "reset"
>
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\p{M}\u0640\u200e\u200f]/gu, "")
    .replace(/[-\u2010-\u2014،,./]/g, " ")
    .replace(/norwyn\s*one\b/g, "norwynone")
    .trim()

function find(records: SearchRecord[], query: string) {
  const phrase = normalize(query)
  if (!phrase) return records.slice(0, 5)
  const words = phrase.split(/\s+/)
  return records
    .flatMap((record) => {
      const title = normalize(record.title),
        alias = normalize(record.alias),
        summary = normalize(record.summary)
      const corpus = [title, alias, summary, normalize(record.text)].join(" ")
      if (
        !words.every((word) =>
          /^(pas|crd|dtr|hl7|cql)$/.test(word)
            ? corpus.split(/[^a-z0-9]+/).includes(word)
            : corpus.includes(word),
        )
      )
        return []
      const exact = title.split(" · ").includes(phrase)
        ? 30
        : words.length > 1 && alias.includes(phrase)
          ? 5
          : 0
      const score = words.reduce(
        (sum, w) => sum + (title.includes(w) ? 9 : alias.includes(w) ? 6 : summary.includes(w) ? 2 : 0),
        exact,
      )
      return [{ record, score }]
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.record)
}
export function Search({
  lang,
  labels,
  children,
  onOpen,
}: {
  lang: Language
  labels: Labels
  children: ReactNode
  onOpen: () => void
}) {
  const t = translate(lang)
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null)
  const [records, setRecords] = useState<SearchRecord[] | null>(null)
  const [query, setQuery] = useState("")
  const [failed, setFailed] = useState(false)
  const results = useMemo(() => find(records ?? [], query), [records, query])
  async function open() {
    onOpen()
    setQuery("")
    setFailed(false)
    dialog.current?.showModal()
    input.current?.focus()
    if (records) return
    try {
      const offline = (window as Window & { norwynSearch?: Record<Language, SearchRecord[]> })
        .norwynSearch
      if (offline) {
        setRecords(offline[lang])
        return
      }
      const response = await fetch("/search/" + lang + ".json")
      if (!response.ok) throw new Error("Search unavailable")
      setRecords(await response.json())
    } catch {
      setFailed(true)
    }
  }
  const status = failed
    ? lang === "ar"
      ? "تعذر تحميل البحث. يرجى تصفح الأقسام أدناه."
      : "Search is unavailable. Browse the sections below."
    : !records
      ? "…"
      : !query
        ? labels.suggestions
        : results.length
          ? labels.results + " (" + results.length + ")"
          : labels.noMatch
  return (
    <>
      <button
        className="open-find"
        type="button"
        aria-label={labels.search}
        aria-haspopup="dialog"
        onClick={open}
      >
        <Icon name="search" />
      </button>
      <dialog
        ref={dialog}
        className="find"
        aria-labelledby="find-title"
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          if (
            (e.target as Element).closest("a") ||
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          )
            e.currentTarget.close()
        }}
      >
        <div className="find-title">
          <h2 id="find-title">{t(labels.searchLabel)}</h2>
          <button
            type="button"
            aria-label={labels.close}
            data-close=""
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="query">
          <Icon name="search" />
          <input
            type="search"
            id="query"
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            dir="auto"
            aria-label={labels.searchInput}
            placeholder={labels.searchInput}
            autoComplete="off"
            maxLength={120}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim() && !e.nativeEvent.isComposing) {
                e.preventDefault()
                dialog.current?.querySelector<HTMLAnchorElement>(".search-results a")?.click()
              }
            }}
          />
        </div>
        <p className="match-label" role="status">
          {t(status)}
        </p>
        <div className="search-results">
          {results.map((r) => (
            <a key={r.href} href={r.href}>
              <span>
                {t(r.title)}
                <small>{t(r.summary)}</small>
              </span>
            </a>
          ))}
        </div>
        {results.length === 0 && (failed || records) && (
          <div className="search-recovery">
            {children}
            <button
              type="button"
              data-reset=""
              onClick={() => {
                setQuery("")
                input.current?.focus()
              }}
            >
              {t(labels.reset)}
            </button>
          </div>
        )}
      </dialog>
    </>
  )
}
export type SearchLabels = Labels
