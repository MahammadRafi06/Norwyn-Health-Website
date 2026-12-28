"use client"
import { useEffect } from "react"
// The links and content remain server-rendered and work without this enhancement.
export function SectionTracker() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".moments a,.service-tabs a"))
    const pairs = links.map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    const header = document.querySelector("header")
    let frame = 0
    function update() {
      frame = 0
      const line = (header?.offsetHeight ?? 0) + Math.min(innerHeight * 0.27, 230)
      for (const { link, section } of pairs) {
        const rect = section?.getBoundingClientRect()
        if (rect && rect.top <= line && rect.bottom > line) link.setAttribute("aria-current", "location")
        else link.removeAttribute("aria-current")
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])
  return null
}
