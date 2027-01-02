// Original pictograms with the same 40-unit grid. Labels are supplied by each link.
const symbols = {
  riskAdjustment:
    "M18 3 4 8v10c0 9 6 14 14 18 3-1 5-3 7-5M18 3l14 5v6M10 21h5l3-8 4 12 3-6h4M35 30a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-2 4 4 4",
  enterprise: "M4 5v30h33M10 28v-6m8 6V17m8 11v-8m8 8V12M10 15l8-6 8 3 9-8m-6 0h6v6",
  pricing:
    "M4 5h16l16 16-15 15L4 19ZM14 12a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm3 14 10-10m-9 2h.1m7 7h.1",
  rcm: "M9 7h23v26H9Z M14 3v8m13-8v8M14 16h12m-12 5h6m-6 5h4M37 28a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-10 0 2 2 4-5",
  payers: "M20 3C25 6 30 8 35 8v10c0 9-6 15-15 19C11 33 5 27 5 18V8c5 0 10-2 15-5Z M13 19l5 5 10-11",
  providers:
    "M11 36V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v31M11 15H4v21h32V15h-7M20 9v9m-4.5-4.5h9M16 36V26h8v10M16 22h2m4 0h2",
  agencies: "M3 14 20 4l17 10H3ZM6 18h28M8 18v13m8-13v13m8-13v13m8-13v13M5 31h30M3 36h34M20 10h.01",
  measure:
    "M6 4h28a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM10 29v-7m6 7V17m6 12v-5m-2-11 4 4 7-8",
  population:
    "M20 18a6 6 0 1 0 0-12 6 6 0 1 0 0 12ZM9 34a11 11 0 0 1 22 0H9ZM30 8a5 5 0 0 1 0 10m0 4c4 0 8 4 8 9h-3M10 8a5 5 0 0 0 0 10m0 4c-4 0-8 4-8 9h3",
  contracts:
    "M7 20V5h19l7 7v22H21M25 5v8h8M12 13h6m-6 5h11M18 29a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM6 29l3 3 5-6",
  intake: "M5 17v15a2 2 0 0 0 2 2h26a2 2 0 0 0 2-2V17M5 23h9l3 5h6l3-5h9M20 3v17m-7-7 7 7 7-7",
  validation:
    "M13 6H7a2 2 0 0 0-2 2v24a2 2 0 0 0 2 2h11m9-20V8a2 2 0 0 0-2-2h-6M12 4h8v6h-8zM11 16h10m-10 5h5m-5 5h3M37 28a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM24 28l3 3 6-7",
  ehr: "M3 8a2 2 0 0 1 2-2h30a2 2 0 0 1 2 2v19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8ZM20 29v6m-8 0h16M7 18h7l4-7 5 12 3-5h7",
  patient:
    "M13 3h14a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM17 7h6m-4 25h2M20 13v10m-5-5h10",
  programme: "M4 34V6m0 28h32M11 28v-7m8 7V16m8 12V12m8 16V6",
}

const arrows = {
  forward: "M3 12h17m-7-7 7 7-7 7",
  back: "M21 12H4m7-7-7 7 7 7",
  chevron: "m6 9 6 6 6-6",
  up: "M12 21V4M5 11l7-7 7 7",
  out: "M5 19 19 5M6 5h13v13",
  close: "m5 5 14 14M19 5 5 19",
  menu: "M2 5h20M2 12h20M2 19h20",
  search: "M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0",
  expand: "M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5",
  fit: "M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5",
  globe: "M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2C6 7 6 17 12 22c6-5 6-15 0-20Z",
}
export function Icon({ name = "forward" }: { name?: keyof typeof arrows }) {
  return (
    <svg
      className={"glyph " + name}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={arrows[name]} />
    </svg>
  )
}
export function Pictogram({ name }: { name: string }) {
  if (!Object.hasOwn(symbols, name)) return null
  return (
    <svg
      className="pictogram"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={symbols[name as keyof typeof symbols]} />
    </svg>
  )
}
