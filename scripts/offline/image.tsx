import type { ImgHTMLAttributes } from "react"
export default function LocalImage({
  src,
  alt,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; unoptimized?: boolean }) {
  const assets = (window as Window & { norwynAssets?: Record<string, string> }).norwynAssets
  const props = { ...rest }
  delete props.unoptimized
  // Data URLs are already embedded, so the offline reader does not use an image optimizer.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt ?? ""} src={assets?.[src]} />
}
