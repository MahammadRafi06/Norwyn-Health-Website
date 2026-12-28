import type { Site } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { Icon, Pictogram } from "./icons"
import { translate, SuiteMark } from "./text"
export type Row = ReturnType<Site["row"]>
export function Rows({ rows, lang }: { rows: Row[]; lang: Language }) {
  const t = translate(lang)
  return (
    <div className="directory">
      {rows.map((r) => (
        <a key={r.key} href={r.href} data-item={r.key}>
          <Pictogram name={r.key} />
          <span>
            {t(r.title)}
            {r.product && <SuiteMark product={r.product} />}
          </span>
          <p>{t(r.desc)}</p>
          <Icon />
        </a>
      ))}
    </div>
  )
}
