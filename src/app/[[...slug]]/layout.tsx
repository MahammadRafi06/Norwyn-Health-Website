import "@/styles/index.css"
import { WebAnalytics } from "@/components/web-analytics"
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
          href={arabic ? "/fonts/dmsans.woff2" : "/fonts/inter.woff2"}
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {arabic && (
          <link
            rel="preload"
            as="font"
            href="/fonts/alexandria.woff2"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        {children}
        {process.env.VERCEL_ENV === "production" && <WebAnalytics />}
      </body>
    </html>
  )
}
