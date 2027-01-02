"use client"

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next"
import { resolvePath } from "@/lib/routing"

function publicPageView(event: BeforeSendEvent) {
  const url = new URL(event.url, window.location.origin)
  const page = resolvePath(url.pathname)
  // Unknown URLs, query strings and fragments may contain visitor-supplied details.
  if (!page || page.id === "error") return null
  return { ...event, url: url.origin + url.pathname }
}

export function WebAnalytics() {
  return <Analytics beforeSend={publicPageView} />
}
