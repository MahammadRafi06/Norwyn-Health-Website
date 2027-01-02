"use client"
import { useState } from "react"

import { url, type Language } from "@/lib/routing"
import type { UI } from "@/lib/content"
import { translate } from "./text"
import { Icon } from "./icons"

type Local = { lang: Language }
export function ServiceFeatures({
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
            <p>{t(entry.description)}</p>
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
