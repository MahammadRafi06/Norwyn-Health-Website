import { languages } from "@/lib/routing"
import { searchIndex } from "@/lib/content"
export const dynamic = "force-static"
export function generateStaticParams() {
  return languages.map((lang) => ({ index: lang + ".json" }))
}
export async function GET(_request: Request, { params }: { params: Promise<{ index: string }> }) {
  const { index } = await params
  const lang = languages.find((l) => index === l + ".json")
  if (!lang) return new Response(null, { status: 404 })
  return Response.json(searchIndex(lang))
}
