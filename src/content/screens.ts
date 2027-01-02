import type { Language, Page } from "@/lib/routing"

// Only the original English captures are available for the payer applications.
const payerSizes = {
  campaigns: [3200, 2304],
  "campaign-results": [3200, 2320],
  "care-gaps": [3520, 1966],
  "member-360": [3520, 1876],
  "why-this-result": [3200, 2324],
  "member-claims": [3200, 1916],
  "provider-360": [3200, 1978],
  "provider-directory": [3200, 1968],
  "build-cohort": [3200, 2274],
  "create-campaign": [3200, 2672],
  "measure-library": [3200, 1924],
  "measure-logic": [3200, 2000],
  runs: [3520, 1476],
  "run-details": [3200, 1514],
  "data-onboarding": [3200, 1822],
  "audit-trail": [3200, 1968],
  "data-quality": [3200, 1990],
  "vbc-initial": [2440, 1910],
  "vbc-corrected": [2440, 1910],
} as const

const providerSizes = {
  "clinic-day": [3200, 2304],
  "patient-chart": [3200, 2060],
  patients: [2880, 1910],
  schedule: [3200, 1900],
  laboratory: [3200, 2320],
  imaging: [3200, 2020],
  "staff-sign-in": [3200, 1920],
  "patient-portal": [2880, 1640],
  "vital-signs": [2720, 1700],
  "lab-result": [2720, 1620],
  "booking-review": [2560, 1700],
  "mobile-home": [780, 1650],
  "mobile-booking": [824, 1952],
  "mobile-results": [824, 1830],
  "mobile-sign-in": [780, 1688],
} as const

export const screenSizes = { ...payerSizes, ...providerSizes }
export type Screen = keyof typeof screenSizes

export const isProviderScreen = (name: string) => Object.hasOwn(providerSizes, name)
export function screenSize(name: Screen, lang: Language) {
  if (name === "mobile-home" && lang === "ar") return [780, 1580] as const
  return screenSizes[name]
}
export function screenPath(name: Screen, lang: Language) {
  return "/screens/" + name + (isProviderScreen(name) ? "-" + lang : "") + ".webp"
}

// Show related views together on the page. Each remains a separate full-size image in the viewer.
const pairs = {
  resultReview: ["patient-chart", "mobile-results"],
  appointmentBooking: ["booking-review", "mobile-booking"],
  patientHome: ["patient-portal", "mobile-home"],
  patientResults: ["lab-result", "mobile-results"],
  signIn: ["staff-sign-in", "mobile-sign-in"],
} as const satisfies Record<string, readonly [Screen, Screen]>

export type Frame = Screen | keyof typeof pairs
export const isPair = (frame: Frame): frame is keyof typeof pairs => Object.hasOwn(pairs, frame)
export const frameScreens = (frame: Frame): readonly Screen[] => (isPair(frame) ? pairs[frame] : [frame])

export const pageScreens: Partial<Record<Page, readonly Frame[]>> = {
  home: ["care-gaps", "member-360", "member-claims", "why-this-result"],
  platform: ["data-quality", "campaigns", "runs", "run-details"],
  payers: ["member-360", "member-claims", "why-this-result"],
  measure: ["campaign-results", "measure-library", "measure-logic", "why-this-result"],
  population: ["care-gaps", "build-cohort", "create-campaign"],
  intake: ["data-onboarding", "data-quality"],
  network: ["provider-360", "provider-directory"],
  controls: ["audit-trail"],
  clinical: ["appointmentBooking", "resultReview", "patientHome", "lab-result"],
  qualityExample: ["campaign-results", "care-gaps", "member-360", "provider-360"],
  fileGuide: ["data-onboarding"],
  rateGuide: ["measure-logic", "why-this-result"],
  providers: ["resultReview", "clinic-day", "appointmentBooking", "patientHome", "signIn"],
  ehr: ["patient-chart", "clinic-day", "patients", "schedule", "laboratory", "imaging"],
  patient: ["patientHome", "appointmentBooking", "patientResults", "vital-signs"],
  access: ["appointmentBooking", "schedule", "clinic-day"],
  clinicalSystems: ["clinic-day", "patients", "patient-chart"],
  diagnostics: ["laboratory", "imaging", "patient-chart"],
}
