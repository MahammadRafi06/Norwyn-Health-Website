import { createRoot } from "react-dom/client"
import { flushSync } from "react-dom"
import { getSite, searchIndex } from "@/lib/content"
import { resolvePath, url } from "@/lib/routing"
import { Website } from "@/components/website"

const root = createRoot(document.getElementById("app")!)
const start = document.documentElement.lang === "ar" ? "/ar/" : "/"
const cache = { en: searchIndex("en"), ar: searchIndex("ar") }
Object.assign(window, { norwynSearch: cache })
let lastPath = ""
function render() {
  const [path, anchor] = location.hash.slice(1).split("#")
  const target = path || start
  const route = resolvePath(target) ?? {
    lang: target.startsWith("/ar/") ? ("ar" as const) : ("en" as const),
    id: "error" as const,
  }
  const site = getSite(route)
  if (target !== lastPath) {
    lastPath = target
    document.documentElement.lang = route.lang
    document.documentElement.dir = route.lang === "ar" ? "rtl" : "ltr"
    document.title = site.documentTitle + (route.id === "home" ? "" : " | Norwyn Health")
    flushSync(() => root.render(<Website key={url(route.lang, route.id)} {...route} />))
  }
  requestAnimationFrame(() => {
    const element = anchor ? document.getElementById(anchor) : null
    if (element) {
      element.scrollIntoView({ behavior: "instant" })
      element.focus({ preventScroll: true })
    } else window.scrollTo({ top: 0, behavior: "instant" })
  })
}
document.addEventListener("click", (event) => {
  const a = event.target instanceof Element ? event.target.closest("a") : null
  if (!a) return
  const link = a.getAttribute("href") ?? ""
  if (!link.startsWith("/") && !link.startsWith("#")) return
  event.preventDefault()
  const hash = "#" + (link.startsWith("#") ? lastPath + link : link)
  if (hash === location.hash) {
    window.dispatchEvent(new HashChangeEvent("hashchange"))
  } else location.hash = hash
})
window.addEventListener("hashchange", render)
render()
