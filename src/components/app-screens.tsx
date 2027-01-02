"use client"
import Image from "next/image"
import { useId, useRef, useState, type KeyboardEvent } from "react"
import {
  frameScreens,
  isPair,
  isProviderScreen,
  screenPath,
  screenSize,
  type Frame,
  type Screen,
} from "@/content/screens"
import type { Copy } from "@/lib/content"
import type { Language } from "@/lib/routing"
import { Icon } from "./icons"
import { translate } from "./text"

type GalleryProps = {
  lang: Language
  copy: Copy["screens"]
  screens: readonly Frame[]
  lazy?: boolean
}

export function AppScreens({ lang, copy, screens, lazy = false }: GalleryProps) {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const t = translate(lang)

  // Page arrows move between workflows. The viewer lets readers inspect each device separately.
  const groups = screens.map(frameScreens)
  const images = groups.flat()
  const name = images[index]
  const group = groups.findIndex((entry) => entry.includes(name))
  const frame = screens[group]
  const [desktop, phone] = groups[group]
  const caption = isPair(frame) ? copy.pairs[frame] : copy.views[frame][0]
  const [title, description] = copy.views[name]
  const [width, height] = screenSize(name, lang)
  const [firstWidth, firstHeight] = screenSize(groups[0][0], lang)
  const portrait = height > width
  const direction = lang === "ar" && isProviderScreen(name) ? "rtl" : "ltr"

  function move(step: number) {
    if (dialog.current?.open) {
      const next = (index + step + images.length) % images.length
      const [w, h] = screenSize(images[next], lang)
      if (h > w !== portrait) setZoomed(w > h && window.matchMedia("(max-width: 640px)").matches)
      viewport.current?.scrollTo(0, 0)
      setIndex(next)
    } else {
      const next = (group + step + groups.length) % groups.length
      setIndex(images.indexOf(groups[next][0]))
    }
  }

  function open(screen: Screen) {
    const [w, h] = screenSize(screen, lang)
    setIndex(images.indexOf(screen))
    setZoomed(w > h && window.matchMedia("(max-width: 640px)").matches)
    dialog.current?.showModal()
    viewport.current?.scrollTo(0, 0)
  }

  function handleKeys(event: KeyboardEvent) {
    if (zoomed && event.target === viewport.current) return
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    if ((dialog.current?.open ? images : groups).length < 2) return
    event.preventDefault()
    const forward = lang === "ar" ? "ArrowLeft" : "ArrowRight"
    move(event.key === forward ? 1 : -1)
  }

  function position(current: number, count: number) {
    return (
      count > 1 && (
        <bdi dir="ltr">
          {current + 1} / {count}
        </bdi>
      )
    )
  }

  function capture(screen: Screen) {
    const [w, h] = screenSize(screen, lang)
    return (
      <Image
        src={screenPath(screen, lang)}
        width={w}
        height={h}
        alt={copy.views[screen][1]}
        loading={lazy ? "lazy" : "eager"}
        unoptimized
      />
    )
  }

  const controls = (
    <span className="app-step">
      <button type="button" aria-label={copy.previous} onClick={() => move(-1)}>
        <Icon name="back" />
      </button>
      <button type="button" aria-label={copy.next} onClick={() => move(1)}>
        <Icon />
      </button>
    </span>
  )
  return (
    <figure className="app-screens" onKeyDown={handleKeys}>
      <div className="app-frame" style={{ aspectRatio: firstWidth / firstHeight }}>
        {capture(desktop)}
        {phone && (
          <button
            type="button"
            className="app-handset"
            aria-haspopup="dialog"
            aria-label={copy.open + " — " + copy.views[phone][0]}
            onClick={() => open(phone)}
          >
            {capture(phone)}
          </button>
        )}
      </div>
      <dialog
        className="app-viewer"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="app-viewer-bar">
          <strong id={titleId} aria-live="polite">
            {t(title)}
          </strong>
          <button
            type="button"
            className="app-zoom"
            onClick={() => {
              setZoomed(!zoomed)
              viewport.current?.scrollTo(0, 0)
              if (!zoomed) viewport.current?.focus()
            }}
          >
            <Icon name={zoomed ? "fit" : "search"} />
            {zoomed ? copy.fit : copy.zoom}
          </button>
          <button
            type="button"
            className="app-close"
            aria-label={copy.close}
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div
          ref={viewport}
          className="app-viewport"
          data-zoom={zoomed}
          data-portrait={portrait}
          dir={direction}
          tabIndex={zoomed ? 0 : -1}
          role="group"
          aria-label={title}
        >
          {capture(name)}
        </div>
        <div className="app-reader">
          <div aria-live="polite" aria-atomic="true">
            <strong>
              {position(index, images.length)} {copy.note}
            </strong>
            <span>{t(description)}</span>
          </div>
          {images.length > 1 && controls}
        </div>
      </dialog>
      <figcaption>
        <span role="status" aria-atomic="true" className="app-caption">
          <strong>{t(caption)}</strong>
          <span>
            {position(group, groups.length)} {copy.note}
          </span>
        </span>
        <button
          type="button"
          className="app-open"
          aria-haspopup="dialog"
          aria-label={copy.open + " — " + copy.views[desktop][0]}
          onClick={() => open(desktop)}
        >
          <Icon name="expand" />
          <span>{copy.open}</span>
        </button>
        {groups.length > 1 && controls}
      </figcaption>
    </figure>
  )
}
