import "@/styles/index.css"
import type { ReactNode } from "react"
type Props = { children: ReactNode; params: Promise<{ slug?: string[] }> }
export default async function RootLayout({ children, params }: Props) {
  const { slug } = await params
  const arabic = slug?.[0] === "ar"
  return (
    <html lang={arabic ? "ar" : "en"} dir={arabic ? "rtl" : "ltr"}>
      <head>
        <link
          rel="preload"
          as="font"
          href="/fonts/dmsans.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href={arabic ? "/fonts/alexandria.woff2" : "/fonts/sourceserif.woff2"}
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
